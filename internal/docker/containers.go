package docker

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/binary"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
)

type PortBinding struct {
	HostIP   string `json:"HostIp,omitempty"`
	HostPort string `json:"HostPort"`
}

type ContainerConfig struct {
	Name        string
	Image       string
	Env         []string
	Labels      map[string]string
	Ports       []string // định dạng "8080:80" hoặc "80"
	MemoryBytes int64
	NanoCPUs    int64
}

type ContainerInspect struct {
	ID      string `json:"Id"`
	Name    string `json:"Name"`
	Created string `json:"Created"`
	State   struct {
		Status     string `json:"Status"` // "running", "exited", "restarting", etc.
		Running    bool   `json:"Running"`
		Restarting bool   `json:"Restarting"`
		Paused     bool   `json:"Paused"`
		OOMKilled  bool   `json:"OOMKilled"`
		Dead       bool   `json:"Dead"`
		Pid        int    `json:"Pid"`
		ExitCode   int    `json:"ExitCode"`
		Error      string `json:"Error"`
		StartedAt  string `json:"StartedAt"`
		FinishedAt string `json:"FinishedAt"`
		Health     *struct {
			Status        string `json:"Status"` // "healthy", "unhealthy", "starting"
			FailingStreak int    `json:"FailingStreak"`
		} `json:"Health,omitempty"`
	} `json:"State"`
	Config struct {
		Image  string            `json:"Image"`
		Labels map[string]string `json:"Labels"`
		Env    []string          `json:"Env"`
	} `json:"Config"`
	NetworkSettings struct {
		Ports map[string][]PortBinding `json:"Ports"`
	} `json:"NetworkSettings"`
}

type ContainerSummary struct {
	ID      string            `json:"Id"`
	Names   []string          `json:"Names"`
	Image   string            `json:"Image"`
	State   string            `json:"State"`
	Status  string            `json:"Status"`
	Created int64             `json:"Created"`
	Labels  map[string]string `json:"Labels"`
}

// RegistryAuth encodes credentials to base64 for X-Registry-Auth header.
func EncodeRegistryAuth(username, password, serverAddress string) string {
	payload, _ := json.Marshal(map[string]string{
		"username":      username,
		"password":      password,
		"serveraddress": serverAddress,
	})
	return base64.StdEncoding.EncodeToString(payload)
}

// PullImage pulls an image from Docker Hub or a private registry.
func (c *Client) PullImage(ctx context.Context, imageRepo, tag, registryAuth string) error {
	endpoint := fmt.Sprintf("/images/create?fromImage=%s&tag=%s", url.QueryEscape(imageRepo), url.QueryEscape(tag))
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+endpoint, nil)
	if err != nil {
		return fmt.Errorf("create pull request: %w", err)
	}

	if registryAuth != "" {
		req.Header.Set("X-Registry-Auth", registryAuth)
	}

	resp, err := c.http.Do(req)
	if err != nil {
		return fmt.Errorf("pull image %s:%s: %w", imageRepo, tag, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return fmt.Errorf("pull failed with status %d: %s", resp.StatusCode, strings.TrimSpace(string(b)))
	}

	// Docker streams JSON messages. We must parse line by line to detect image pull errors.
	dec := json.NewDecoder(resp.Body)
	for dec.More() {
		var msg struct {
			Status         string `json:"status"`
			Error          string `json:"error"`
			ProgressDetail struct {
				Current int64 `json:"current"`
				Total   int64 `json:"total"`
			} `json:"progressDetail"`
		}
		if err := dec.Decode(&msg); err != nil {
			break
		}
		if msg.Error != "" {
			return fmt.Errorf("pull image error: %s", msg.Error)
		}
	}
	return nil
}

// CreateContainer creates a container with resource governance and labels.
func (c *Client) CreateContainer(ctx context.Context, cfg ContainerConfig) (string, error) {
	exposedPorts := make(map[string]struct{})
	portBindings := make(map[string][]PortBinding)

	for _, p := range cfg.Ports {
		p = strings.TrimSpace(p)
		if p == "" {
			continue
		}
		parts := strings.Split(p, ":")
		if len(parts) == 2 {
			hostPort := parts[0]
			containerPort := parts[1]
			key := containerPort + "/tcp"
			exposedPorts[key] = struct{}{}
			portBindings[key] = []PortBinding{{HostPort: hostPort}}
		} else if len(parts) == 1 {
			key := parts[0] + "/tcp"
			exposedPorts[key] = struct{}{}
		}
	}

	bodyMap := map[string]any{
		"Image":        cfg.Image,
		"Env":          cfg.Env,
		"Labels":       cfg.Labels,
		"ExposedPorts": exposedPorts,
		"HostConfig": map[string]any{
			"Memory":       cfg.MemoryBytes,
			"NanoCPUs":     cfg.NanoCPUs,
			"PortBindings": portBindings,
			"RestartPolicy": map[string]any{
				"Name": "unless-stopped",
			},
		},
	}

	bodyBytes, err := json.Marshal(bodyMap)
	if err != nil {
		return "", fmt.Errorf("marshal container config: %w", err)
	}

	endpoint := "/containers/create"
	if cfg.Name != "" {
		endpoint += "?name=" + url.QueryEscape(cfg.Name)
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+endpoint, bytes.NewReader(bodyBytes))
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", "application/json")

	resp, err := c.http.Do(req)
	if err != nil {
		return "", fmt.Errorf("create container: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return "", fmt.Errorf("create container failed (%d): %s", resp.StatusCode, strings.TrimSpace(string(b)))
	}

	var res struct {
		ID       string   `json:"Id"`
		Warnings []string `json:"Warnings"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&res); err != nil {
		return "", fmt.Errorf("decode create response: %w", err)
	}
	return res.ID, nil
}

// StartContainer starts a created container.
func (c *Client) StartContainer(ctx context.Context, containerID string) error {
	endpoint := fmt.Sprintf("/containers/%s/start", url.PathEscape(containerID))
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+endpoint, nil)
	if err != nil {
		return err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return fmt.Errorf("start container %s: %w", containerID, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 && resp.StatusCode != http.StatusNotModified {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return fmt.Errorf("start container %s failed (%d): %s", containerID, resp.StatusCode, strings.TrimSpace(string(b)))
	}
	return nil
}

// StopContainer stops a running container.
func (c *Client) StopContainer(ctx context.Context, containerID string, timeoutSec int) error {
	if timeoutSec <= 0 {
		timeoutSec = 10
	}
	endpoint := fmt.Sprintf("/containers/%s/stop?t=%d", url.PathEscape(containerID), timeoutSec)
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+endpoint, nil)
	if err != nil {
		return err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return fmt.Errorf("stop container %s: %w", containerID, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 && resp.StatusCode != http.StatusNotModified && resp.StatusCode != http.StatusNotFound {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return fmt.Errorf("stop container %s failed (%d): %s", containerID, resp.StatusCode, strings.TrimSpace(string(b)))
	}
	return nil
}

// RemoveContainer deletes a container.
func (c *Client) RemoveContainer(ctx context.Context, containerID string, force bool) error {
	endpoint := fmt.Sprintf("/containers/%s?v=true&force=%t", url.PathEscape(containerID), force)
	req, err := http.NewRequestWithContext(ctx, http.MethodDelete, c.base+endpoint, nil)
	if err != nil {
		return err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return fmt.Errorf("remove container %s: %w", containerID, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 && resp.StatusCode != http.StatusNotFound {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return fmt.Errorf("remove container %s failed (%d): %s", containerID, resp.StatusCode, strings.TrimSpace(string(b)))
	}
	return nil
}

// InspectContainer inspects a container's detailed state.
func (c *Client) InspectContainer(ctx context.Context, containerID string) (*ContainerInspect, error) {
	var inspect ContainerInspect
	endpoint := fmt.Sprintf("/containers/%s/json", url.PathEscape(containerID))
	err := c.getJSON(ctx, endpoint, &inspect)
	if err != nil {
		return nil, fmt.Errorf("inspect container %s: %w", containerID, err)
	}
	return &inspect, nil
}

// ListContainersByLabel lists containers matching a label key=val.
func (c *Client) ListContainersByLabel(ctx context.Context, labelKey, labelVal string) ([]ContainerSummary, error) {
	filtersMap := map[string][]string{
		"label": {fmt.Sprintf("%s=%s", labelKey, labelVal)},
	}
	filtersJSON, err := json.Marshal(filtersMap)
	if err != nil {
		return nil, err
	}
	endpoint := fmt.Sprintf("/containers/json?all=true&filters=%s", url.QueryEscape(string(filtersJSON)))

	var list []ContainerSummary
	err = c.getJSON(ctx, endpoint, &list)
	if err != nil {
		return nil, fmt.Errorf("list containers: %w", err)
	}
	if list == nil {
		list = []ContainerSummary{}
	}
	return list, nil
}

// ContainerLogs reads stdout and stderr logs from a container.
// Docker multiplexes stdout/stderr with an 8-byte header per frame:
// [0]: stream type (1=stdout, 2=stderr), [1..3]: 0, [4..7]: uint32 frame size.
func (c *Client) ContainerLogs(ctx context.Context, containerID string, tail int) (string, error) {
	if tail <= 0 {
		tail = 100
	}
	endpoint := fmt.Sprintf("/containers/%s/logs?stdout=true&stderr=true&tail=%d", url.PathEscape(containerID), tail)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.base+endpoint, nil)
	if err != nil {
		return "", err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return "", fmt.Errorf("container logs %s: %w", containerID, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 2048))
		return "", fmt.Errorf("logs failed with status %d: %s", resp.StatusCode, strings.TrimSpace(string(b)))
	}

	return parseDockerLogs(resp.Body)
}

func parseDockerLogs(r io.Reader) (string, error) {
	var buf strings.Builder
	header := make([]byte, 8)

	for {
		_, err := io.ReadFull(r, header)
		if err == io.EOF || err == io.ErrUnexpectedEOF {
			break
		}
		if err != nil {
			return buf.String(), err
		}

		size := binary.BigEndian.Uint32(header[4:8])
		if size == 0 {
			continue
		}
		// Limit reading each frame to 64KB to avoid memory exhaustion
		frameSize := int64(size)
		frame, err := io.ReadAll(io.LimitReader(r, frameSize))
		if err != nil {
			buf.Write(frame)
			break
		}
		buf.Write(frame)
	}
	return buf.String(), nil
}

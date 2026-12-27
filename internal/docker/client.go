// Package docker is a minimal Docker Engine API client using only the
// standard library. Phase 0 needs version/info; Phase 1 adds services,
// image pulls and Swarm service updates.
package docker

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"
	"time"
)

// apiVersion pins the Engine API; 1.43 = Docker 24+, supported by all
// currently maintained Docker Engine releases.
const apiVersion = "v1.43"

type Client struct {
	http *http.Client
	base string
}

// New accepts "unix:///var/run/docker.sock" or "tcp://host:2375"
// (e.g. a docker-socket-proxy).
func New(host string) (*Client, error) {
	u, err := url.Parse(host)
	if err != nil {
		return nil, fmt.Errorf("parse docker host: %w", err)
	}
	tr := &http.Transport{MaxIdleConns: 4, IdleConnTimeout: 30 * time.Second}
	base := ""
	switch u.Scheme {
	case "unix":
		sock := u.Path
		tr.DialContext = func(ctx context.Context, _, _ string) (net.Conn, error) {
			var d net.Dialer
			return d.DialContext(ctx, "unix", sock)
		}
		base = "http://docker/" + apiVersion
	case "tcp", "http":
		base = "http://" + u.Host + "/" + apiVersion
	default:
		return nil, fmt.Errorf("unsupported docker host scheme %q", u.Scheme)
	}
	return &Client{http: &http.Client{Transport: tr, Timeout: 30 * time.Second}, base: base}, nil
}

type Version struct {
	Version       string `json:"Version"`
	APIVersion    string `json:"ApiVersion"`
	Os            string `json:"Os"`
	Arch          string `json:"Arch"`
	KernelVersion string `json:"KernelVersion"`
}

type Info struct {
	Containers        int    `json:"Containers"`
	ContainersRunning int    `json:"ContainersRunning"`
	ContainersStopped int    `json:"ContainersStopped"`
	Images            int    `json:"Images"`
	OperatingSystem   string `json:"OperatingSystem"`
	NCPU              int    `json:"NCPU"`
	MemTotal          int64  `json:"MemTotal"`
	Swarm             struct {
		LocalNodeState   string `json:"LocalNodeState"`
		ControlAvailable bool   `json:"ControlAvailable"`
		Nodes            int    `json:"Nodes"`
	} `json:"Swarm"`
}

func (c *Client) Version(ctx context.Context) (*Version, error) {
	var v Version
	return &v, c.getJSON(ctx, "/version", &v)
}

func (c *Client) Info(ctx context.Context) (*Info, error) {
	var i Info
	return &i, c.getJSON(ctx, "/info", &i)
}

func (c *Client) getJSON(ctx context.Context, path string, out any) error {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.base+path, nil)
	if err != nil {
		return err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return fmt.Errorf("docker %s: %s: %s", path, resp.Status, strings.TrimSpace(string(b)))
	}
	return json.NewDecoder(resp.Body).Decode(out)
}

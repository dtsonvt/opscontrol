package docker

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
)

type PruneResult struct {
	ImagesDeleted     int   `json:"imagesDeleted"`
	ContainersDeleted int   `json:"containersDeleted"`
	SpaceReclaimed    int64 `json:"spaceReclaimed"`
}

type imagePruneResponse struct {
	ImagesDeleted  []map[string]any `json:"ImagesDeleted"`
	SpaceReclaimed int64            `json:"SpaceReclaimed"`
}

type containerPruneResponse struct {
	ContainersDeleted []string `json:"ContainersDeleted"`
	SpaceReclaimed    int64    `json:"SpaceReclaimed"`
}

type buildPruneResponse struct {
	SpaceReclaimed int64 `json:"SpaceReclaimed"`
}

// PruneImages deletes unused/dangling Docker images.
func (c *Client) PruneImages(ctx context.Context, danglingOnly bool) (int, int64, error) {
	filters := map[string][]string{
		"dangling": {fmt.Sprintf("%t", danglingOnly)},
	}
	filtersJSON, _ := json.Marshal(filters)
	endpoint := fmt.Sprintf("/images/prune?filters=%s", url.QueryEscape(string(filtersJSON)))

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+endpoint, nil)
	if err != nil {
		return 0, 0, err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return 0, 0, fmt.Errorf("prune images: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 2048))
		return 0, 0, fmt.Errorf("prune images failed (%d): %s", resp.StatusCode, strings.TrimSpace(string(b)))
	}

	var res imagePruneResponse
	if err := json.NewDecoder(resp.Body).Decode(&res); err != nil {
		return 0, 0, err
	}
	return len(res.ImagesDeleted), res.SpaceReclaimed, nil
}

// PruneContainers deletes all stopped containers.
func (c *Client) PruneContainers(ctx context.Context) (int, int64, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+"/containers/prune", nil)
	if err != nil {
		return 0, 0, err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return 0, 0, fmt.Errorf("prune containers: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 2048))
		return 0, 0, fmt.Errorf("prune containers failed (%d): %s", resp.StatusCode, strings.TrimSpace(string(b)))
	}

	var res containerPruneResponse
	if err := json.NewDecoder(resp.Body).Decode(&res); err != nil {
		return 0, 0, err
	}
	return len(res.ContainersDeleted), res.SpaceReclaimed, nil
}

// PruneBuildCache deletes unused Docker build cache.
func (c *Client) PruneBuildCache(ctx context.Context) (int64, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+"/build/prune", nil)
	if err != nil {
		return 0, err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return 0, fmt.Errorf("prune build cache: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 2048))
		return 0, fmt.Errorf("prune build cache failed (%d): %s", resp.StatusCode, strings.TrimSpace(string(b)))
	}

	var res buildPruneResponse
	if err := json.NewDecoder(resp.Body).Decode(&res); err != nil {
		return 0, err
	}
	return res.SpaceReclaimed, nil
}

// RestartContainer restarts a container gracefully.
func (c *Client) RestartContainer(ctx context.Context, containerID string, timeoutSec int) error {
	if timeoutSec <= 0 {
		timeoutSec = 10
	}
	endpoint := fmt.Sprintf("/containers/%s/restart?t=%d", url.PathEscape(containerID), timeoutSec)
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+endpoint, nil)
	if err != nil {
		return err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return fmt.Errorf("restart container %s: %w", containerID, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 && resp.StatusCode != http.StatusNotModified {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 2048))
		return fmt.Errorf("restart container %s failed (%d): %s", containerID, resp.StatusCode, strings.TrimSpace(string(b)))
	}
	return nil
}

// PruneAll performs a comprehensive cleanup of dangling images, stopped containers, and build cache.
func (c *Client) PruneAll(ctx context.Context) (*PruneResult, error) {
	imgCount, imgReclaimed, err := c.PruneImages(ctx, true)
	if err != nil {
		return nil, err
	}

	cntCount, cntReclaimed, err := c.PruneContainers(ctx)
	if err != nil {
		return nil, err
	}

	buildReclaimed, _ := c.PruneBuildCache(ctx) // Best-effort for build cache

	return &PruneResult{
		ImagesDeleted:     imgCount,
		ContainersDeleted: cntCount,
		SpaceReclaimed:    imgReclaimed + cntReclaimed + buildReclaimed,
	}, nil
}

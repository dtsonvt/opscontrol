package server

import (
	"errors"
	"net/http"
	"time"

	"opscontrol/internal/metrics"
)

func (s *Server) handleSystemHistory(w http.ResponseWriter, r *http.Request) {
	if s.metrics == nil {
		writeError(w, http.StatusServiceUnavailable, "metrics history is not enabled")
		return
	}
	rng := r.URL.Query().Get("range")
	if rng == "" {
		rng = "1h"
	}
	history, err := s.metrics.Query(r.Context(), rng, time.Now().UTC())
	if errors.Is(err, metrics.ErrInvalidRange) {
		writeError(w, http.StatusBadRequest, err.Error())
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, history)
}

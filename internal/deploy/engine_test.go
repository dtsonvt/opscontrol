package deploy

import (
	"errors"
	"testing"
)

func TestAppMutexLock(t *testing.T) {
	engine := NewEngine(nil, nil, nil, nil)
	lock := engine.getAppLock(1)

	if !lock.TryLock() {
		t.Fatal("Expected to acquire lock on fresh app")
	}

	if lock.TryLock() {
		t.Fatal("Should fail to acquire lock when already held")
	}

	lock.Unlock()

	if !lock.TryLock() {
		t.Fatal("Expected to re-acquire lock after unlock")
	}
	lock.Unlock()
}

func TestResolveRegistryAuthNotFound(t *testing.T) {
	engine := NewEngine(nil, nil, nil, nil)
	auth := engine.resolveRegistryAuth(nil, "my-app:latest")
	if auth != "" {
		t.Fatalf("Expected empty auth for unknown registry, got %s", auth)
	}
}

func TestErrorsDefined(t *testing.T) {
	if !errors.Is(ErrDeployInProgress, ErrDeployInProgress) {
		t.Fatal("ErrDeployInProgress match failed")
	}
	if !errors.Is(ErrDiskCritical, ErrDiskCritical) {
		t.Fatal("ErrDiskCritical match failed")
	}
}

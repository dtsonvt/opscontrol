package appstore

import (
	"strings"
	"testing"
)

func TestGenerateSlug(t *testing.T) {
	cases := []struct {
		name     string
		expected string
	}{
		{"My App", "my-app"},
		{"Awesome-Service 2.0", "awesome-service-2-0"},
		{"   ---Clean Me---  ", "clean-me"},
		{"", "app"},
	}

	for _, c := range cases {
		got := generateSlug(c.name)
		if got != c.expected {
			t.Errorf("generateSlug(%q) = %q, want %q", c.name, got, c.expected)
		}
	}
}

func TestGenerateAndVerifyWebhookToken(t *testing.T) {
	rawToken, hash, err := generateDeployToken()
	if err != nil {
		t.Fatalf("generateDeployToken: %v", err)
	}

	if !strings.HasPrefix(rawToken, "oc_dep_") {
		t.Fatalf("Token should start with oc_dep_, got: %s", rawToken)
	}

	if len(hash) != 64 {
		t.Fatalf("Token hash should be 64 hex chars, got: %s", hash)
	}

	app := &App{
		WebhookSecretHash: hash,
	}

	store := &Store{}
	if !store.VerifyWebhookToken(app, rawToken) {
		t.Fatal("VerifyWebhookToken should return true for valid raw token")
	}

	if store.VerifyWebhookToken(app, "oc_dep_wrong_token_123456789") {
		t.Fatal("VerifyWebhookToken should return false for invalid token")
	}

	if store.VerifyWebhookToken(app, "") {
		t.Fatal("VerifyWebhookToken should return false for empty token")
	}
}

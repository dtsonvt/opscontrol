package crypto

import (
	"testing"
)

func TestEncryptDecrypt(t *testing.T) {
	key, err := GenerateRandomKey()
	if err != nil {
		t.Fatalf("GenerateRandomKey: %v", err)
	}

	secret := "sample-registry-token-for-unit-test"
	encrypted, err := Encrypt(key, secret)
	if err != nil {
		t.Fatalf("Encrypt: %v", err)
	}

	if encrypted == secret {
		t.Fatal("Encrypted text must not match plaintext")
	}

	decrypted, err := Decrypt(key, encrypted)
	if err != nil {
		t.Fatalf("Decrypt: %v", err)
	}

	if decrypted != secret {
		t.Fatalf("Expected %s, got %s", secret, decrypted)
	}
}

func TestDecryptWithWrongKey(t *testing.T) {
	key1, _ := GenerateRandomKey()
	key2, _ := GenerateRandomKey()

	secret := "secret-token"
	encrypted, err := Encrypt(key1, secret)
	if err != nil {
		t.Fatalf("Encrypt: %v", err)
	}

	_, err = Decrypt(key2, encrypted)
	if err == nil {
		t.Fatal("Expected error when decrypting with wrong key")
	}
}

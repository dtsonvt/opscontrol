VERSION ?= dev

.PHONY: dev-api dev-web web build test fmt docker clean

# Terminal 1: API on :8080 (data in ./data, docker via local socket)
dev-api:
	OC_SETUP_TOKEN=dev-token go run ./cmd/opscontrol

# Terminal 2: Vite on :5173 with /api proxied to :8080
dev-web:
	cd web && npm run dev

web:
	cd web && npm ci && npm run build

build: web
	CGO_ENABLED=1 go build -ldflags "-X main.version=$(VERSION)" -o bin/opscontrol ./cmd/opscontrol

test:
	go vet ./...
	CGO_ENABLED=1 go test ./...

fmt:
	gofmt -w .

docker:
	docker build --build-arg VERSION=$(VERSION) -t opscontrol:$(VERSION) .

clean:
	rm -rf bin data web/dist/assets web/dist/index.html

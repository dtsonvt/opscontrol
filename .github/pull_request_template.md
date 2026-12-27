## Summary

<!-- Briefly describe what this PR changes and why. -->

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Documentation / CI / chore
- [ ] Refactor (no behavior change)

## Verification

- [ ] `gofmt -l .` is empty and `go vet ./...` passes
- [ ] `CGO_ENABLED=1 go test -race ./...` passes
- [ ] `cd web && npx eslint . && npm run build` passes
- [ ] No secrets, tokens, or personal data included in the diff

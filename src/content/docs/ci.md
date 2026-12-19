---
title: "Set up CI"
---

The installer checks the pinned digest before running the CLI. Use a self-hosted Linux x64 glibc or macOS arm64 runner with curl, CA certificates, mktemp and sha256sum or shasum.

## GitHub Actions

```yaml
name: Check CLI
on: workflow_dispatch
permissions: {}
jobs:
  check:
    runs-on: [self-hosted, linux, x64]
    steps:
      - uses: SuperPassword/sp-cli-releases@a5078bb2cad8b4bb97a770566846416a620436e3 # setup-v1.0.0
      - run: sp --version
```

## GitLab CI/CD

```yaml
include:
  - remote: 'https://raw.githubusercontent.com/SuperPassword/sp-cli-releases/setup-v1.0.0/ci/gitlab.yml'
    integrity: 'sha256-UKgwDEBzzcC3/97jEsQ+ytUOiZy++c+VJfcXUH31kv0='
check-sp:
  extends: .setup-sp
  script:
    - sp --version
```

Use GitLab 17.9+ for `integrity`. Custom `before_script` and `after_script` must retain the template steps with `!reference`. Installation needs no credentials. In trusted deployment jobs only, inject `SP_SERVER`, the service account token and any required Access pair.

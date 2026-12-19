---
title: "設定 CI"
---

安裝器會先驗證固定的雜湊值。請使用自架 Linux x64 glibc 或 macOS arm64 執行器，需有 curl、CA 憑證、mktemp 及 sha256sum 或 shasum。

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

`integrity` 需要 GitLab 17.9 以上。自訂 `before_script` 或 `after_script` 時用 `!reference` 保留範本步驟。安裝無須憑證。只在可信任的部署工作中注入 `SP_SERVER`、服務帳號權杖及必要的 Access 憑證組。

---
title: "CI einrichten"
---

Das Installationsskript prüft zuerst die Prüfsumme. Nutze einen eigenen Linux-x64-Runner mit glibc oder macOS arm64 mit curl, CA-Zertifikaten, mktemp und sha256sum oder shasum.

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

`integrity` erfordert GitLab 17.9 oder höher. Übernimm bei eigenem `before_script` oder `after_script` die Vorlagenschritte mit `!reference`. Die Installation braucht keine Zugangsdaten. Übergib `SP_SERVER`, das Dienstkonto-Token und gegebenenfalls beide Access-Werte nur an vertrauenswürdige Bereitstellungsjobs.

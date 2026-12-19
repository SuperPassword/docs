---
title: "Configurer la CI"
---

L’installateur vérifie l’empreinte avant toute exécution. Utilisez un runner autohébergé Linux x64 glibc ou macOS arm64 équipé de curl, de certificats CA, de mktemp et de sha256sum ou shasum.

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

Utilisez GitLab 17.9 ou ultérieur pour `integrity`. Si vous redéfinissez `before_script` ou `after_script`, conservez les étapes avec `!reference`. L’installation se fait sans identifiants. Réservez `SP_SERVER`, le jeton de service et les éventuels identifiants Access aux déploiements de confiance.

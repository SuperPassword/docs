---
title: "Configurar CI"
---

El instalador comprueba la suma antes de ejecutar la CLI. Usa un runner propio Linux x64 glibc o macOS arm64 con curl, certificados CA, mktemp y sha256sum o shasum.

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

Usa GitLab 17.9+ para `integrity`. Conserva los pasos de la plantilla con `!reference` si personalizas `before_script` o `after_script`. Instalar no requiere credenciales. Solo en tareas de despliegue de confianza, inyecta `SP_SERVER`, el token de servicio y las dos variables de Access si procede.

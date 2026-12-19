---
title: "Instalar la CLI"
---

Descarga el ejecutable `sp` para tu equipo. No necesitas Bun. Evalúa esta versión preliminar con datos ficticios.

## Descargar y verificar

En un directorio vacío, ejecuta el bloque de tu plataforma. Si falla SHA-256, detente. La versión de macOS lleva una firma ad hoc y no está notarizada.

### macOS · Apple silicon

```sh
base=https://github.com/SuperPassword/sp-cli-releases/releases/download/v0.1.0-preview.1
curl -fLSs "$base/sp-darwin-arm64" -o sp &&
printf '%s  sp\n' 'b7a5121c8153784d38a1212e76e6da11f24a46f046078ce230881ac10272167c' | shasum -a 256 -c - &&
mkdir -p "$HOME/.local/bin" &&
install -m 0755 sp "$HOME/.local/bin/sp"
```

### Linux · x86-64 · glibc

```sh
base=https://github.com/SuperPassword/sp-cli-releases/releases/download/v0.1.0-preview.1
curl -fLSs "$base/sp-linux-x64" -o sp &&
printf '%s  sp\n' '34103ea7ce1ddf25ac4605a38bb5cfc87e2b7ca93321b132411578d9271048a7' | sha256sum -c - &&
mkdir -p "$HOME/.local/bin" &&
install -m 0755 sp "$HOME/.local/bin/sp"
```

## Comprobar la conexión

Sustituye el origen por tu servidor HTTPS. Debes ver `0.1.0-preview.1` y `ok`. Si usas Access, configura primero sus credenciales.

```sh
export PATH="$HOME/.local/bin:$PATH"
export SP_SERVER=https://vault.example.org
sp --version
sp status
```

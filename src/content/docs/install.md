---
title: "Install the CLI"
---

Download the standalone `sp` executable for your machine. You do not need Bun. This preview is intended for evaluation with synthetic data.

## Download and verify

In an empty directory, run the block for your platform. Stop if the SHA-256 check fails. The macOS build has an ad hoc signature and is not notarized.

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

## Check the connection

Replace the example origin with your HTTPS server. Expect `0.1.0-preview.1` and `ok`. If Access protects the server, configure its credentials first.

```sh
export PATH="$HOME/.local/bin:$PATH"
export SP_SERVER=https://vault.example.org
sp --version
sp status
```

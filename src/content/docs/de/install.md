---
title: "CLI installieren"
---

Lade die passende ausführbare Datei `sp` herunter. Du brauchst kein Bun. Teste diese Vorschau mit synthetischen Daten.

## Herunterladen und prüfen

Führe den passenden Block in einem leeren Verzeichnis aus. Brich bei einem SHA-256-Fehler ab. Die macOS-Datei hat eine Ad-hoc-Signatur und keine Apple-Notarisierung.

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

## Verbindung prüfen

Ersetze die Adresse durch deinen HTTPS-Server. Du solltest `0.1.0-preview.1` und `ok` sehen. Richte bei Bedarf zuerst die Access-Zugangsdaten ein.

```sh
export PATH="$HOME/.local/bin:$PATH"
export SP_SERVER=https://vault.example.org
sp --version
sp status
```

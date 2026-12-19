---
title: "Installer la CLI"
---

Téléchargez l’exécutable autonome `sp` adapté à votre machine. Bun est facultatif. Évaluez cette préversion avec des données fictives.

## Télécharger et vérifier

Dans un répertoire vide, exécutez le bloc pour votre système. Arrêtez si la vérification SHA-256 échoue. La version macOS a une signature ad hoc sans notarisation Apple.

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

## Vérifier la connexion

Remplacez l’origine par celle de votre serveur HTTPS. Vous devez voir `0.1.0-preview.1` et `ok`. Si Access protège le serveur, configurez ses identifiants au préalable.

```sh
export PATH="$HOME/.local/bin:$PATH"
export SP_SERVER=https://vault.example.org
sp --version
sp status
```

---
title: "安裝 CLI"
---

下載適合你電腦的 `sp` 執行檔，無須安裝 Bun。這是預覽版，請用模擬資料測試。

## 下載與驗證

在空目錄執行對應平台的指令。若 SHA-256 驗證失敗，請停止安裝。macOS 版本僅有臨時簽章，尚未通過 Apple 公證。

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

## 測試連線

將範例網址換成你的 HTTPS 伺服器。預期輸出為 `0.1.0-preview.1` 和 `ok`。若啟用 Access，請先設定憑證。

```sh
export PATH="$HOME/.local/bin:$PATH"
export SP_SERVER=https://vault.example.org
sp --version
sp status
```

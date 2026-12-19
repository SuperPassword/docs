---
title: "身分驗證與 Access"
---

用 `sp status` 確認閘道連線，再用 `sp whoami` 確認應用程式身分。兩項檢查彼此獨立。

## Cloudflare Access

保留瀏覽器登入，新增只允許指定服務權杖的 **Service Auth** 政策。透過可信任的祕密管理服務注入下列兩個變數。不要讓 API 略過驗證。瀏覽器使用同源 Access Cookie。

- `SP_ACCESS_CLIENT_ID` → `CF-Access-Client-Id`
- `SP_ACCESS_CLIENT_SECRET` → `CF-Access-Client-Secret`

`SP_SERVER` 必須是沒有路徑的 HTTPS 來源。`/api/health` 和 `/api/v2` 均拒絕重新導向。若遇到 302，請檢查政策與兩個憑證變數。

## 選擇一種身分

個人登入需注入 `SP_EMAIL`、`SP_PASSWORD` 與 `SP_SECRET_KEY`。離線保管復原金鑰。工作階段 30 分鐘後到期。請在臨時 Shell 執行。

```sh
set +x
SP_SESSION=$(sp signin --raw) || exit 1
export SP_SESSION
unset SP_EMAIL SP_PASSWORD SP_SECRET_KEY
sp whoami
sp signout
unset SP_SESSION
```

CI 的應用程式身分僅使用 `SP_SERVICE_ACCOUNT_TOKEN`。只授予必要保險庫的讀取權限，與閘道權杖分開輪替。

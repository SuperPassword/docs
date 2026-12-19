---
title: "自架伺服器"
---

需要包含 deploy 目錄的伺服器原始碼、Docker Compose 和郵件服務。公開 CLI 發行包不含伺服器。請從原始碼根目錄選用一種資料庫。

## 設定郵件與註冊

驗證碼、邀請與帳號通知共用同一種發信方式。同時設定兩種方式會阻止啟動，避免誤用服務商。

- **SMTP** — 設定 `SMTP_URL` 和 `MAIL_FROM`，也支援舊名稱 `SMTP_FROM`。遠端伺服器須支援 TLS。
- **Cloudflare Email Sending** — 設定 `CF_EMAIL_ACCOUNT_ID`、`CF_EMAIL_API_TOKEN` 和已啟用網域的純郵件地址，例如 `MAIL_FROM=notify@example.org`。權杖僅限該帳戶，選擇 [Email Sending → Edit](https://developers.cloudflare.com/email-service/get-started/send-emails/)（[Email Sending Write](https://developers.cloudflare.com/api/email-sending/methods/send/)）。不要共用 Access 權杖。

使用 Docker secret 時，移除直接設定的權杖，將 `CF_EMAIL_API_TOKEN_FILE` 設為主機上的檔案路徑，並在下方指令的 `up` 前加上 `-f deploy/compose.cloudflare.yaml`。API 逾時為 10 秒。排入佇列即視為已受理。發信失敗時會回傳 `delivered: false`，邀請仍有效。若不再需要，請撤銷邀請。

### 註冊與邀請

將設定存為 `signup.yaml`。邀請信使用 `SP_PUBLIC_URL` 指定的公開 HTTPS 網址。未設定 `SP_SIGNUP_ALLOWED_EMAILS` 時開放註冊，設定後僅允許清單內或有待處理邀請的信箱註冊，清單為空時僅限受邀者。變更後重新啟動。

```yaml
services:
  app:
    environment:
      SP_PUBLIC_URL: "https://vault.example.org"
      SP_SIGNUP_ALLOWED_EMAILS: "admin@example.org,ops@example.org"
```

## SQLite

```sh
docker compose -p super-password -f deploy/compose.yaml -f signup.yaml up --build -d --wait
```

## PostgreSQL

注入隨機產生且持久保存的十六進位 `POSTGRES_PASSWORD`。切換 Compose 設定不會自動搬移資料。

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## 對外開放前驗證

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

預期回應為 `{"status":"ok"}`。使用 HTTPS 反向代理，停用請求本文紀錄並限制流量。驗證允許的信箱可收信，其他信箱被拒絕。

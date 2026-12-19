---
title: "自架伺服器"
---

需要包含 deploy 目錄的伺服器原始碼、Docker Compose 和可用的 SMTP 帳號。公開 CLI 發行包不含伺服器。請從原始碼根目錄選用一種資料庫。

## 設定郵件與註冊

安全注入 `SMTP_URL` 和 `SMTP_FROM`。將下列設定存為 `signup.yaml`，僅允許清單內的信箱註冊。未設定時開放註冊，空值則關閉註冊。變更後重新啟動。

```yaml
services:
  app:
    environment:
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

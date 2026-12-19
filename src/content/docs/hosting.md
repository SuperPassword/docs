---
title: "Self-host the server"
---

You need the server source tree with its deploy directory, Docker Compose and a working SMTP account. The public CLI release contains no server. From the source root, choose one database.

## Configure email and signup

Inject `SMTP_URL` and `SMTP_FROM` securely. Save this override as `signup.yaml` to allow only listed addresses. Omitting the variable allows open signup. An empty value closes signup. Restart after changes.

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

Inject a persistent random hexadecimal `POSTGRES_PASSWORD`. Switching Compose files does not copy data between volumes.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Verify before exposure

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Expect `{"status":"ok"}`. Use an HTTPS reverse proxy, disable request body logging and apply edge rate limits. Test delivery to an allowed mailbox and refusal for a different one.

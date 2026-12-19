---
title: "Self-host the server"
---

You need the server source tree with its deploy directory, Docker Compose and an email provider. The public CLI release contains no server. From the source root, choose one database.

## Configure email and signup

Choose one transport for verification codes, invitations and account notifications. Setting both stops startup to avoid sending mail through the wrong provider.

- **SMTP** — Supply `SMTP_URL` and `MAIL_FROM`. Existing `SMTP_FROM` still works. Remote servers require TLS.
- **Cloudflare Email Sending** — Set `CF_EMAIL_ACCOUNT_ID`, `CF_EMAIL_API_TOKEN` and a plain sender address such as `MAIL_FROM=notify@example.org` on an onboarded domain. Scope the token to that account with [Email Sending → Edit](https://developers.cloudflare.com/email-service/get-started/send-emails/) ([Email Sending Write](https://developers.cloudflare.com/api/email-sending/methods/send/)). Do not reuse an Access token.

For a Docker secret, omit the direct token, set `CF_EMAIL_API_TOKEN_FILE` to the host secret path and add `-f deploy/compose.cloudflare.yaml` before `up` below. The API timeout is 10 seconds. Queued mail counts as accepted. A failed invitation remains active with `delivered: false`. Revoke it if no longer needed.

### Signup and invitations

Save this override as `signup.yaml`. Set `SP_PUBLIC_URL` to your public HTTPS origin for invitations. Signup is open if `SP_SIGNUP_ALLOWED_EMAILS` is unset. When set, listed addresses and addresses with a pending invitation can register. An empty list allows only invited addresses. Restart after changes.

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

Inject a persistent random hexadecimal `POSTGRES_PASSWORD`. Switching Compose files does not copy data between volumes.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Verify before exposure

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Expect `{"status":"ok"}`. Use an HTTPS reverse proxy, disable request body logging and apply edge rate limits. Test delivery to an allowed mailbox and refusal for a different one.

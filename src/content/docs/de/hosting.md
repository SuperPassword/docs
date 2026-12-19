---
title: "Server selbst betreiben"
---

Du benötigst den Serverquellcode mit dem Verzeichnis deploy, Docker Compose und einen E-Mail-Dienst. Der öffentliche CLI-Download enthält keinen Server. Wähle im Projektverzeichnis eine Datenbank.

## E-Mail und Registrierung einrichten

Wähle einen Versandweg für Codes, Einladungen und Kontobenachrichtigungen. Sind beide eingerichtet, startet der Server nicht. Das verhindert den Versand über den falschen Anbieter.

- **SMTP** — Setze `SMTP_URL` und `MAIL_FROM`. Der bisherige Name `SMTP_FROM` bleibt gültig. Externe Server benötigen TLS.
- **Cloudflare Email Sending** — Setze `CF_EMAIL_ACCOUNT_ID`, `CF_EMAIL_API_TOKEN` und eine reine Absenderadresse einer aktivierten Domain, etwa `MAIL_FROM=notify@example.org`. Beschränke das Token auf dieses Konto mit [Email Sending → Edit](https://developers.cloudflare.com/email-service/get-started/send-emails/) ([Email Sending Write](https://developers.cloudflare.com/api/email-sending/methods/send/)). Nutze ein eigenes Token für Access.

Für ein Docker-Secret entferne das direkte Token, setze `CF_EMAIL_API_TOKEN_FILE` auf den Hostpfad der Datei und ergänze vor `up` die Option `-f deploy/compose.cloudflare.yaml`. Die API hat ein Zeitlimit von 10 Sekunden. Eingereihte Nachrichten gelten als angenommen. Bei Versandfehlern bleibt die Einladung mit `delivered: false` aktiv. Widerrufe sie bei Bedarf.

### Registrierung und Einladungen

Speichere die Konfiguration als `signup.yaml`. Setze `SP_PUBLIC_URL` für Einladungen auf die öffentliche HTTPS-Adresse. Ohne `SP_SIGNUP_ALLOWED_EMAILS` ist die Registrierung offen. Mit Liste dürfen sich gelistete oder eingeladene Adressen registrieren, bei leerer Liste nur Adressen mit offener Einladung. Starte nach Änderungen neu.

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

Verwende für `POSTGRES_PASSWORD` einen dauerhaft gespeicherten zufälligen Hexwert. Der Wechsel der Compose-Datei kopiert keine Daten.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Vor der Freigabe prüfen

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Erwartete Antwort ist `{"status":"ok"}`. Verwende einen HTTPS-Reverse-Proxy mit Ratenbegrenzung ohne Protokollierung der Anfrageinhalte. Teste die Zustellung an eine erlaubte Adresse und die Ablehnung einer anderen.

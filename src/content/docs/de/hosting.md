---
title: "Server selbst betreiben"
---

Du benötigst den Serverquellcode mit dem Verzeichnis deploy, Docker Compose und ein SMTP-Konto. Der öffentliche CLI-Download enthält keinen Server. Wähle im Projektverzeichnis eine Datenbank.

## E-Mail und Registrierung einrichten

Übergib `SMTP_URL` und `SMTP_FROM` sicher. Speichere diese Konfiguration als `signup.yaml`, um nur gelistete Adressen zuzulassen. Ohne die Variable ist die Registrierung offen. Ein leerer Wert schließt sie. Starte nach Änderungen neu.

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

Verwende für `POSTGRES_PASSWORD` einen dauerhaft gespeicherten zufälligen Hexwert. Der Wechsel der Compose-Datei kopiert keine Daten.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Vor der Freigabe prüfen

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Erwartete Antwort ist `{"status":"ok"}`. Verwende einen HTTPS-Reverse-Proxy mit Ratenbegrenzung ohne Protokollierung der Anfrageinhalte. Teste die Zustellung an eine erlaubte Adresse und die Ablehnung einer anderen.

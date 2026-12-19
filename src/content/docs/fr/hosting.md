---
title: "Auto-hébergement"
---

Il vous faut les sources du serveur avec le dossier deploy, Docker Compose et un compte SMTP. La distribution publique de la CLI ne contient pas le serveur. Depuis la racine des sources, choisissez une base.

## Configurer les courriels et les inscriptions

Injectez `SMTP_URL` et `SMTP_FROM` de façon sécurisée. Enregistrez ce fichier sous `signup.yaml` pour limiter les inscriptions aux adresses indiquées. Une variable absente ouvre les inscriptions. Une valeur vide les ferme. Redémarrez après modification.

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

Injectez une valeur hexadécimale aléatoire persistante dans `POSTGRES_PASSWORD`. Changer les fichiers Compose ne transfère pas les données.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Vérifier avant exposition

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Réponse attendue, `{"status":"ok"}`. Utilisez un proxy inverse HTTPS, désactivez les journaux des corps de requêtes et limitez le débit. Vérifiez la livraison à une adresse autorisée et le refus pour une autre.

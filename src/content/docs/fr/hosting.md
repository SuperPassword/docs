---
title: "Auto-hébergement"
---

Il vous faut les sources du serveur avec le dossier deploy, Docker Compose et un service de messagerie. La distribution publique de la CLI ne contient pas le serveur. Depuis la racine des sources, choisissez une base.

## Configurer les courriels et les inscriptions

Choisissez un seul mode d’envoi pour les codes, les invitations et les notifications de compte. Configurer les deux bloque le démarrage pour éviter un envoi par le mauvais fournisseur.

- **SMTP** — Définissez `SMTP_URL` et `MAIL_FROM`. L’ancien nom `SMTP_FROM` reste accepté. TLS est obligatoire pour les serveurs distants.
- **Cloudflare Email Sending** — Configurez `CF_EMAIL_ACCOUNT_ID`, `CF_EMAIL_API_TOKEN` et une adresse simple sur un domaine activé, par exemple `MAIL_FROM=notify@example.org`. Limitez le jeton à ce compte avec [Email Sending → Edit](https://developers.cloudflare.com/email-service/get-started/send-emails/) ([Email Sending Write](https://developers.cloudflare.com/api/email-sending/methods/send/)). Utilisez un jeton distinct de celui d’Access.

Pour un secret Docker, omettez le jeton direct, indiquez le chemin du fichier hôte dans `CF_EMAIL_API_TOKEN_FILE` et ajoutez `-f deploy/compose.cloudflare.yaml` avant `up`. Le délai maximal est de 10 secondes. Un message en attente est considéré comme accepté. Si l’envoi échoue, l’invitation reste active avec `delivered: false`. Révoquez-la si elle est inutile.

### Inscriptions et invitations

Enregistrez ce fichier sous `signup.yaml`. Indiquez l’adresse HTTPS publique dans `SP_PUBLIC_URL` pour les invitations. Sans `SP_SIGNUP_ALLOWED_EMAILS`, les inscriptions sont ouvertes. Avec cette liste, les adresses indiquées ou ayant une invitation en attente peuvent s’inscrire. Une liste vide exige une invitation. Redémarrez après modification.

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

Injectez une valeur hexadécimale aléatoire persistante dans `POSTGRES_PASSWORD`. Changer les fichiers Compose ne transfère pas les données.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Vérifier avant exposition

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Réponse attendue, `{"status":"ok"}`. Utilisez un proxy inverse HTTPS, désactivez les journaux des corps de requêtes et limitez le débit. Vérifiez la livraison à une adresse autorisée et le refus pour une autre.

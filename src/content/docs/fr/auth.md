---
title: "Authentification et Access"
---

Vérifiez la passerelle avec `sp status`, puis l’identité applicative avec `sp whoami`. Ces contrôles sont indépendants.

## Cloudflare Access

Conservez la connexion web. Ajoutez une politique **Service Auth** limitée à un jeton de service. Injectez les deux variables depuis un gestionnaire de secrets. Ne contournez pas Access pour l’API. Le navigateur utilise le cookie de même origine.

- `SP_ACCESS_CLIENT_ID` → `CF-Access-Client-Id`
- `SP_ACCESS_CLIENT_SECRET` → `CF-Access-Client-Secret`

Donnez à `SP_SERVER` une origine HTTPS sans chemin. Les routes `/api/health` et `/api/v2` refusent les redirections. En cas de 302, vérifiez la politique et les deux identifiants.

## Choisir une identité

Pour un compte personnel, injectez `SP_EMAIL`, `SP_PASSWORD` et `SP_SECRET_KEY`. Gardez la clé de récupération hors ligne. La session expire après 30 minutes. Utilisez un shell temporaire.

```sh
set +x
SP_SESSION=$(sp signin --raw) || exit 1
export SP_SESSION
unset SP_EMAIL SP_PASSWORD SP_SECRET_KEY
sp whoami
sp signout
unset SP_SESSION
```

En CI, utilisez uniquement `SP_SERVICE_ACCOUNT_TOKEN` comme identité applicative. Limitez la lecture aux coffres nécessaires. Renouvelez ce jeton indépendamment de celui de la passerelle.

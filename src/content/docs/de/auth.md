---
title: "Authentifizierung und Access"
---

Prüfe mit `sp status` das Gateway und mit `sp whoami` die Anwendungsidentität. Beide Prüfungen sind unabhängig.

## Cloudflare Access

Behalte die Browseranmeldung bei. Erstelle eine **Service Auth**-Regel für genau ein Dienst-Token. Übergebe beide Variablen aus einem Secret-Manager. Nimm die API nicht von Access aus. Der Browser verwendet das Cookie desselben Ursprungs.

- `SP_ACCESS_CLIENT_ID` → `CF-Access-Client-Id`
- `SP_ACCESS_CLIENT_SECRET` → `CF-Access-Client-Secret`

Setze `SP_SERVER` auf eine HTTPS-Adresse ohne Pfad. `/api/health` und `/api/v2` lehnen Weiterleitungen ab. Prüfe bei 302 die Richtlinie und beide Zugangsdaten.

## Eine Identität auswählen

Übergebe für ein persönliches Konto `SP_EMAIL`, `SP_PASSWORD` und `SP_SECRET_KEY`. Verwahre den Wiederherstellungsschlüssel offline. Die Sitzung läuft nach 30 Minuten ab. Nutze eine temporäre Shell.

```sh
set +x
SP_SESSION=$(sp signin --raw) || exit 1
export SP_SESSION
unset SP_EMAIL SP_PASSWORD SP_SECRET_KEY
sp whoami
sp signout
unset SP_SESSION
```

Nutze in CI nur `SP_SERVICE_ACCOUNT_TOKEN` als Anwendungsidentität. Gewähre Lesezugriff nur auf benötigte Tresore. Erneuere das Gateway-Token unabhängig davon.

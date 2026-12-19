---
title: "Authentication and Access"
---

Check the gateway with `sp status`, then check the application identity with `sp whoami`. Passing one check does not imply the other.

## Cloudflare Access

Keep browser login enabled. Add a **Service Auth** policy scoped to one service token. Inject both variables below from a trusted secret store. Do not use API bypass. Browsers use the same-origin Access cookie.

- `SP_ACCESS_CLIENT_ID` → `CF-Access-Client-Id`
- `SP_ACCESS_CLIENT_SECRET` → `CF-Access-Client-Secret`

Set `SP_SERVER` to an HTTPS origin without a path. Both `/api/health` and `/api/v2` reject redirects. For a 302, check the Service Auth policy and the credential pair.

## Choose one identity

For personal use, inject `SP_EMAIL`, `SP_PASSWORD` and `SP_SECRET_KEY`. Keep your recovery key offline. The session expires after 30 minutes. Run these commands in a disposable shell.

```sh
set +x
SP_SESSION=$(sp signin --raw) || exit 1
export SP_SESSION
unset SP_EMAIL SP_PASSWORD SP_SECRET_KEY
sp whoami
sp signout
unset SP_SESSION
```

For CI, inject only `SP_SERVICE_ACCOUNT_TOKEN` as the application identity. Grant read access to the required vaults only. Rotate it separately from the gateway token.

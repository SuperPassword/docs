---
title: "Autenticación y Access"
---

Comprueba la puerta de enlace con `sp status` y la identidad en la aplicación con `sp whoami`. Son comprobaciones independientes.

## Cloudflare Access

Mantén el inicio de sesión web. Añade una política **Service Auth** para un solo token de servicio. Inyecta ambas variables desde un almacén de secretos. No excluyas la API. El navegador usa la cookie de Access del mismo origen.

- `SP_ACCESS_CLIENT_ID` → `CF-Access-Client-Id`
- `SP_ACCESS_CLIENT_SECRET` → `CF-Access-Client-Secret`

Configura `SP_SERVER` con un origen HTTPS sin ruta. Tanto `/api/health` como `/api/v2` rechazan redirecciones. Ante un 302, revisa la política y ambas credenciales.

## Elegir una identidad

Para uso personal, inyecta `SP_EMAIL`, `SP_PASSWORD` y `SP_SECRET_KEY`. Guarda la clave de recuperación sin conexión. La sesión dura 30 minutos. Usa una terminal temporal.

```sh
set +x
SP_SESSION=$(sp signin --raw) || exit 1
export SP_SESSION
unset SP_EMAIL SP_PASSWORD SP_SECRET_KEY
sp whoami
sp signout
unset SP_SESSION
```

En CI, usa solo `SP_SERVICE_ACCOUNT_TOKEN` como identidad de aplicación. Concede lectura solo en las bóvedas necesarias. Rota esta credencial por separado.

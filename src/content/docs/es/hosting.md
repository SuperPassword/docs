---
title: "Alojar el servidor"
---

Necesitas el código del servidor con el directorio deploy, Docker Compose y un servicio de correo. La descarga pública de la CLI no incluye el servidor. Desde la raíz del código, elige una base de datos.

## Configurar correo y registro

Elige un solo transporte para códigos, invitaciones y avisos de cuenta. Configurar ambos impide el arranque para evitar envíos por el proveedor equivocado.

- **SMTP** — Configura `SMTP_URL` y `MAIL_FROM`. Se admite el nombre anterior `SMTP_FROM`. Los servidores remotos requieren TLS.
- **Cloudflare Email Sending** — Define `CF_EMAIL_ACCOUNT_ID`, `CF_EMAIL_API_TOKEN` y una dirección de un dominio habilitado, por ejemplo `MAIL_FROM=notify@example.org`. Limita el token a esa cuenta con [Email Sending → Edit](https://developers.cloudflare.com/email-service/get-started/send-emails/) ([Email Sending Write](https://developers.cloudflare.com/api/email-sending/methods/send/)). No reutilices el token de Access.

Para usar un secreto de Docker, omite el token directo, indica la ruta del archivo del host en `CF_EMAIL_API_TOKEN_FILE` y añade `-f deploy/compose.cloudflare.yaml` antes de `up`. La API tiene un límite de 10 segundos. Un mensaje en cola cuenta como aceptado. Una invitación fallida sigue activa con `delivered: false`. Revócala si ya no es necesaria.

### Registro e invitaciones

Guarda la configuración como `signup.yaml`. Define `SP_PUBLIC_URL` con la dirección HTTPS pública para las invitaciones. Sin `SP_SIGNUP_ALLOWED_EMAILS`, el registro está abierto. Con la lista, se admiten las direcciones indicadas o con una invitación pendiente. Una lista vacía exige invitación. Reinicia tras los cambios.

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

Inyecta una contraseña hexadecimal aleatoria persistente en `POSTGRES_PASSWORD`. Cambiar archivos Compose no copia los datos entre volúmenes.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Verificar antes de publicar

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Espera `{"status":"ok"}`. Usa un proxy inverso HTTPS, desactiva los registros de cuerpos y limita las solicitudes. Verifica el envío a un buzón permitido y el rechazo de otro.

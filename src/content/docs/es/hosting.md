---
title: "Alojar el servidor"
---

Necesitas el código del servidor con el directorio deploy, Docker Compose y una cuenta SMTP. La descarga pública de la CLI no incluye el servidor. Desde la raíz del código, elige una base de datos.

## Configurar correo y registro

Inyecta `SMTP_URL` y `SMTP_FROM` de forma segura. Guarda la configuración como `signup.yaml` para permitir solo las direcciones indicadas. Omitir la variable abre el registro. Dejarla vacía lo cierra. Reinicia tras los cambios.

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

Inyecta una contraseña hexadecimal aleatoria persistente en `POSTGRES_PASSWORD`. Cambiar archivos Compose no copia los datos entre volúmenes.

```sh
docker compose -p super-password -f deploy/compose.yaml -f deploy/compose.postgres.yaml -f signup.yaml up --build -d --wait
```

## Verificar antes de publicar

```sh
curl -fsS http://127.0.0.1:3000/api/health
```

Espera `{"status":"ok"}`. Usa un proxy inverso HTTPS, desactiva los registros de cuerpos y limita las solicitudes. Verifica el envío a un buzón permitido y el rechazo de otro.

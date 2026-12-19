---
title: "Leer, inyectar y ejecutar"
---

Usa una bóveda de prueba Demo con un elemento Database. El formato es `sp://bóveda/elemento/[sección/]campo`. Codifica los espacios como `%20`.

## sp read

Escribe en un archivo privado nuevo para evitar los registros de CI. Elimina los archivos en claro al terminar.

```sh
sp read 'sp://Demo/Database/password' -o ./db-password
sp read 'sp://Demo/Database/Connection/API%20key' -o ./api-key
```

## sp inject

Guarda la plantilla como `app.tpl`. El modo estricto rechaza algunos caracteres estructurales. Valida el formato de salida.

```text
DB_PASSWORD={{ sp://Demo/Database/password }}
```

```sh
sp inject --strict -i app.tpl -o app.env
```

## sp run

Pasa el valor al proceso hijo. Sustituye `./deploy` por tu ejecutable. Evita imprimir el entorno. Los valores transformados pueden quedar visibles.

```sh
sp run --env 'DB_PASSWORD=sp://Demo/Database/password' -- ./deploy
```

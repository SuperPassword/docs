---
title: "Actualizar y revertir"
---

El esquema de base de datos puede seguir igual aunque cambie el contenido. El servidor puede reescribir los datos en Store 3 o 4. Las versiones anteriores podrían dejar de leerlos.

## Antes de actualizar

Pausa las escrituras y registra las imágenes y la configuración. Haz una copia completa de PostgreSQL o una copia coherente de SQLite con la aplicación detenida. Restaura en un entorno aislado y prueba la lectura.

## Validar la actualización

Actualiza a la vez el servidor, la web y la CLI. Las sesiones, el directorio, Connect y las cuentas con escritura o varias bóvedas pueden activar Store 4. Prueba el acceso web, la lista de registro y una cuenta de servicio antes de reanudar las escrituras.

```sh
sp status
sp whoami
sp read 'sp://Demo/Database/username' -o ./upgrade-check
```

## Revertir

Detén las escrituras y guarda la base nueva por separado. Restaura juntas las imágenes, clientes, configuración y copia anteriores. Faltarán las escrituras posteriores. Repite las revocaciones y verifica los permisos antes de reabrir el tráfico.

---
title: "Migrar desde op"
---

Enumera referencias, permisos, archivos y códigos de salida. Prueba con datos ficticios en otra bóveda. Crea identidades de Super Password. Nunca entregues tu token de 1Password a `sp`.

## Asignar campos y archivos

Recrea los elementos en la web o con una plantilla JSON protegida. Revisa las 20 plantillas. Se admiten 100 campos y 10 adjuntos por elemento, hasta 1 MiB por archivo. Si una etiqueta se repite o coincide con `password`, usa un ID único o una sección.

```sh
sp item template list
sp read -n 'op://Demo/Database/Connection/API%20key' -o ./new-key
sp item attachment list Files --vault Demo
sp item attachment get Files config.bin --vault Demo -o ./new.bin
cmp ./expected.bin ./new.bin
```

## Cambiar primero una tarea

Ambos esquemas URI funcionan. Activa `SP_OP_COMPAT=1` solo para alias `OP_*` admitidos en un entorno limpio. Compara en privado valores, claves JSON, saltos de línea y códigos de salida. Conserva la tarea anterior hasta validar la nueva y revoca las credenciales sin uso.

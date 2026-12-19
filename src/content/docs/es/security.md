---
title: "Modelo de seguridad"
---

Esta versión preliminar no tiene una auditoría de seguridad independiente. Evalúala con datos ficticios.

## Dónde se descifra

La CLI o el navegador desbloquean las claves y descifran los elementos localmente. El servidor almacena datos cifrados y gestiona identidades, permisos y metadatos de auditoría. Protege los dispositivos y la entrega web. Un cliente comprometido puede ver los datos en claro.

## Claves y firmas

El protocolo v2 combina X25519 y ML-KEM-768 para encapsular claves. XChaCha20-Poly1305 protege las claves de bóveda. Deben verificarse ambas firmas, Ed25519 y ML-DSA-65.

## Recuperación y revocación

La recuperación personal requiere la clave sin conexión y un código de correo válido diez minutos. La recuperación de equipo solo devuelve el acceso compartido. Revocar no borra copias previas. Si se requiere una nueva clave de bóveda, el propietario debe renovarla antes de escribir.

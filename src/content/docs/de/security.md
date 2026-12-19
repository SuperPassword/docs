---
title: "Sicherheitsmodell"
---

Diese Vorschau wurde nicht unabhängig sicherheitsgeprüft. Verwende synthetische Testdaten.

## Ort der Entschlüsselung

CLI oder Browser entsperren Tresorschlüssel und entschlüsseln Einträge lokal. Der Server speichert verschlüsselte Inhalte und verwaltet Identitäten, Rechte und Audit-Metadaten. Schütze Endgeräte und die Auslieferung des Webclients. Ein kompromittierter Client kann Klartext lesen.

## Schlüssel und Signaturen

Protokoll v2 kombiniert X25519 und ML-KEM-768 zur Schlüsselkapselung. XChaCha20-Poly1305 schützt die Tresorschlüssel. Beide Signaturen, Ed25519 und ML-DSA-65, müssen gültig sein.

## Wiederherstellung und Widerruf

Die persönliche Wiederherstellung erfordert den Offline-Schlüssel und einen zehn Minuten gültigen E-Mail-Code. Die Teamwiederherstellung stellt nur gemeinsamen Zugriff wieder her. Widerrufe löschen keine vorhandenen Kopien. Bei erforderlichem Schlüsselwechsel muss der Eigentümer diesen vor weiteren Schreibzugriffen abschließen.

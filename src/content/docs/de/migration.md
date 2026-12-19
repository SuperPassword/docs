---
title: "Von op migrieren"
---

Erfasse Referenzen, Berechtigungen, Dateien und erwartete Exitcodes. Teste Beispieldaten in einem eigenen Tresor. Erstelle neue Super-Password-Identitäten. Übergib niemals ein 1Password-Token an `sp`.

## Felder und Dateien zuordnen

Erstelle Einträge im Web oder mit einer geschützten JSON-Vorlage neu. Prüfe die 20 Vorlagen. Pro Eintrag sind 100 eigene Felder und 10 Anhänge mit jeweils 1 MiB möglich. Nutze bei doppelten oder reservierten Namen wie `password` einen Abschnitt oder eine eindeutige ID.

```sh
sp item template list
sp read -n 'op://Demo/Database/Connection/API%20key' -o ./new-key
sp item attachment list Files --vault Demo
sp item attachment get Files config.bin --vault Demo -o ./new.bin
cmp ./expected.bin ./new.bin
```

## Zuerst einen Job umstellen

Beide URI-Schemata funktionieren. Aktiviere `SP_OP_COMPAT=1` für unterstützte `OP_*`-Aliasse nur in einer sauberen Umgebung. Vergleiche Werte, JSON-Schlüssel, Zeilenumbrüche und Exitcodes ohne Protokollierung. Behalte den alten Job bis zur erfolgreichen Prüfung und widerrufe danach ungenutzte Zugangsdaten.

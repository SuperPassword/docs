---
title: "Upgrade und Rollback"
---

Ein gleiches Datenbankschema garantiert keine Kompatibilität. Der Server kann den Inhalt im Format Store 3 oder 4 speichern. Ältere Server können ihn dann möglicherweise nicht lesen.

## Vor dem Upgrade

Stoppe Schreibzugriffe und dokumentiere Images und Einstellungen. Sichere PostgreSQL vollständig oder erstelle bei gestoppter Anwendung ein konsistentes SQLite-Backup. Stelle es isoliert wieder her und teste einen Lesezugriff.

## Upgrade prüfen

Aktualisiere Server, Webclient und CLI gemeinsam. Sitzungen, Verzeichnisänderungen, Connect und Dienstkonten mit Schreibzugriff oder mehreren Tresoren können Store 4 auslösen. Prüfe Webanmeldung, Registrierung und Dienstkonto vor der Freigabe.

```sh
sp status
sp whoami
sp read 'sp://Demo/Database/username' -o ./upgrade-check
```

## Rollback

Stoppe Schreibzugriffe und sichere die neue Datenbank separat. Stelle die vorherigen Images, Clients, Einstellungen und den passenden Snapshot gemeinsam wieder her. Spätere Änderungen fehlen. Wiederhole Widerrufe und prüfe die Rechte vor der Freigabe.

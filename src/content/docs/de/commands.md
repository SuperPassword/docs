---
title: "Lesen, einfügen und ausführen"
---

Verwende einen Testtresor Demo mit dem Eintrag Database. Format: `sp://Tresor/Eintrag/[Abschnitt/]Feld`. Schreibe Leerzeichen als `%20`.

## sp read

Schreibe in eine neue private Datei, damit keine Werte im CI-Protokoll landen. Lösche Klartextdateien nach Gebrauch.

```sh
sp read 'sp://Demo/Database/password' -o ./db-password
sp read 'sp://Demo/Database/Connection/API%20key' -o ./api-key
```

## sp inject

Speichere die Vorlage als `app.tpl`. Der strikte Modus weist bestimmte Strukturzeichen zurück. Prüfe das Zielformat.

```text
DB_PASSWORD={{ sp://Demo/Database/password }}
```

```sh
sp inject --strict -i app.tpl -o app.env
```

## sp run

Übergib den Wert an den Kindprozess. Ersetze `./deploy` durch dein Programm. Gib die Umgebung nicht aus. Umgeformte Werte können sichtbar bleiben.

```sh
sp run --env 'DB_PASSWORD=sp://Demo/Database/password' -- ./deploy
```

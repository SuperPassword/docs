---
title: "Mise à niveau et retour arrière"
---

Un schéma identique ne garantit pas la compatibilité. Le serveur peut réécrire les données au format Store 3 ou 4, illisible par une ancienne version.

## Avant la mise à niveau

Suspendez les écritures et consignez les images et réglages. Sauvegardez PostgreSQL en entier ou réalisez une copie cohérente de SQLite avec l’application arrêtée. Restaurez dans un environnement isolé et testez la lecture.

## Valider la mise à niveau

Mettez à jour le serveur, le client web et la CLI ensemble. Sessions, annuaire, Connect et comptes de service en écriture ou multicoffres peuvent déclencher Store 4. Testez la connexion web, les restrictions d’inscription et un compte de service avant de reprendre les écritures.

```sh
sp status
sp whoami
sp read 'sp://Demo/Database/username' -o ./upgrade-check
```

## Retour arrière

Suspendez les écritures et conservez la nouvelle base séparément. Restaurez ensemble les images, clients, réglages et sauvegarde précédents. Les écritures ultérieures seront absentes. Réappliquez les révocations et vérifiez les droits avant la reprise.

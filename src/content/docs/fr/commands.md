---
title: "Lire, injecter et exécuter"
---

Dans le coffre de test Demo, créez une entrée Database. Le format est `sp://coffre/entrée/[section/]champ`. Encodez les espaces avec `%20`.

## sp read

Écrivez dans un nouveau fichier privé pour éviter les journaux de CI. Supprimez les fichiers en clair après utilisation.

```sh
sp read 'sp://Demo/Database/password' -o ./db-password
sp read 'sp://Demo/Database/Connection/API%20key' -o ./api-key
```

## sp inject

Enregistrez le modèle dans `app.tpl`. Le mode strict refuse certains caractères structurels. Validez le format du résultat.

```text
DB_PASSWORD={{ sp://Demo/Database/password }}
```

```sh
sp inject --strict -i app.tpl -o app.env
```

## sp run

Transmettez la valeur au processus enfant. Remplacez `./deploy` par votre exécutable. N’affichez pas l’environnement. Les valeurs transformées peuvent rester visibles.

```sh
sp run --env 'DB_PASSWORD=sp://Demo/Database/password' -- ./deploy
```

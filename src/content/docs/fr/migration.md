---
title: "Migrer depuis op"
---

Recensez les références, droits, fichiers et codes de sortie attendus. Testez des données fictives dans un coffre distinct. Créez des identités Super Password. Ne donnez jamais de jeton 1Password à `sp`.

## Associer les champs et fichiers

Recréez les entrées sur le web ou avec un modèle JSON protégé. Vérifiez les 20 modèles. Limites par entrée, 100 champs personnalisés et 10 pièces jointes de 1 Mio chacune. Pour les libellés en double ou réservés comme `password`, précisez la section ou un identifiant unique.

```sh
sp item template list
sp read -n 'op://Demo/Database/Connection/API%20key' -o ./new-key
sp item attachment list Files --vault Demo
sp item attachment get Files config.bin --vault Demo -o ./new.bin
cmp ./expected.bin ./new.bin
```

## Basculer une première tâche

Les deux schémas URI fonctionnent. Activez `SP_OP_COMPAT=1` uniquement pour les alias `OP_*` acceptés dans un environnement vierge. Comparez en privé les valeurs, clés JSON, sauts de ligne et codes de sortie. Conservez l’ancienne tâche jusqu’à validation, puis révoquez les identifiants inutilisés.

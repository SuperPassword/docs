---
title: "Modèle de sécurité"
---

Cette préversion n’a pas fait l’objet d’un audit de sécurité indépendant. Utilisez des données fictives.

## Lieu du déchiffrement

La CLI ou le navigateur déverrouille les clés et déchiffre les entrées localement. Le serveur stocke le contenu chiffré et gère les identités, droits et métadonnées d’audit. Protégez les appareils et la distribution du client web. Un client compromis voit les données en clair.

## Clés et signatures

Le protocole v2 combine X25519 et ML-KEM-768 pour l’encapsulation. XChaCha20-Poly1305 protège les clés des coffres. Les signatures Ed25519 et ML-DSA-65 doivent toutes deux être valides.

## Récupération et révocation

La récupération personnelle exige la clé hors ligne et un code reçu par courriel valable dix minutes. Celle de l’équipe restaure uniquement les accès partagés. La révocation ne supprime pas les copies existantes. Si une nouvelle clé est requise, le propriétaire doit la renouveler avant toute écriture.

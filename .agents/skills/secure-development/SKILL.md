---

name: secure-development
description: "Sécuriser au quotidien une entrée, une sortie, une dépendance ou un traitement sensible dans les applications Next.js et les packages Immo Suite."
---

# Contrôler le trajet de la donnée

Suivre une valeur depuis sa source jusqu’à chaque effet, y compris les réponses, redirections, caches et journaux. Situer le contrôle dans le [modèle de sécurité](../../../docs/security/security-model.md).

1. Délimiter les données acceptées par Zod, tailles et valeurs comprises. Projeter les seuls champs modifiables. Utiliser `safeInternalPath` pour une destination locale et une origine de confiance pour les liens de récupération.
2. Traiter actions et handlers comme accessibles directement. Vérifier session et droits pour les opérations protégées. Pour une mutation par cookie, vérifier la protection contre les requêtes intersites du canal utilisé, y compris derrière le proxy. Garder les lectures sans effet métier.
3. Lier les paramètres SQL et limiter les identifiants dynamiques à une liste fermée. Éviter les injections HTML et les URL non contrôlées. Vérifier les données sérialisées vers les composants clients et l’isolation du cache après révocation.
4. Sur une entrée exposée aux abus, identifier limites, refus et signaux d’alerte. Préserver la réponse uniforme de récupération de compte. Pour un futur fichier, vérifier taille, type réel, nom, analyse, stockage privé et autorisation avant restitution.
5. Examiner les nouvelles dépendances, scripts et permissions. Garder secrets, données privées et détails fournisseur hors des sorties, traces et fixtures. Lancer les contrôles de sécurité pertinents.

Tester un rejet sans effet et sans divulgation. Indiquer les protections encore absentes. Réserver les revues spécialisées et la modélisation formelle aux demandes explicites.

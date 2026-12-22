---

name: authorization
description: "Définir, modifier ou tester les droits d’accès Supabase, les rôles, la sélection d’organisation et les autorisations par produit ou ressource."
---

# Décider de l’accès avant chaque effet

Construire une matrice acteur × organisation × opération × produit × ressource. Comparer les [contrôles existants](../../../docs/architecture/multi-tenancy.md) aux règles acceptées. Faire trancher une nouvelle permission métier avant de l’accorder.

- Vérifier l’utilisateur côté serveur avec `requireUser()` ou `auth.getUser()`. Un cookie actif et un UUID du navigateur ne servent qu’à sélectionner une cible. Dériver le produit depuis l’application.
- Pour une organisation existante, vérifier l’appartenance. Pour une opération produit, exiger aussi `requireApplicationAccess`. Appliquer la permission ou le rôle autorisé et la propriété de la ressource. Contrôler ce que chaque helper garantit réellement. Traiter séparément la création initiale via RPC.
- Porter le refus par défaut dans le cas d’usage réutilisable. Vérifier les autres entrées, y compris les appels directs à l’API de données. Restreindre les projections et écritures à l’organisation validée, même pour un membre de deux organisations.
- Conserver les protections SQL, les contraintes et la RLS. Revalider les préconditions modifiables lors de l’écriture. Éviter de révéler l’existence d’une cible privée.

Tester succès, anonyme, session révoquée, rôle insuffisant, produit désactivé, ressource étrangère et sélecteur périmé. Vérifier absence de fuite et de mutation, y compris hors UI. Pour les rôles, couvrir promotion interdite et maintien du dernier propriétaire.

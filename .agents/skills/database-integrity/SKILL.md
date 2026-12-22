---

name: database-integrity
description: "Préparer ou relire une migration Supabase, un accès Drizzle, une écriture concurrente ou une reprise idempotente dans Immo Suite."
---

# Préserver les invariants de persistance

Suivre le [workflow de migrations](../../../docs/development/database-migrations.md) et consulter `supabase-postgres-best-practices` pour le travail PostgreSQL. Inventorier les chemins d’écriture, y compris RPC, triggers et accès directs.

1. Définir clés, nullabilité, contraintes et références composites incluant l’organisation. Vérifier précision et arrondi des montants. Relire grants, RLS par opération et fonctions privilégiées.
2. Pour une transition, inclure périmètre, état ou version attendue dans l’écriture. Distinguer zéro ligne, succès validé et erreur. Pour un invariant multi-ligne, choisir contrainte ou transaction avec synchronisation explicite. Tester les ordres concurrents avec deux connexions.
3. Si un rejeu est possible, borner la clé à l’acteur, à l’organisation et à l’opération. Refuser un contenu différent sous une même clé. Pour un effet externe à issue inconnue, réconcilier avant reprise.
4. Contrôler requêtes répétées, projections, pagination stable et index sur des données représentatives. Vérifier les limites du pool et la fin du contexte local après commit et rollback de `withUserDatabase`.
5. Créer le SQL canonique avec `pnpm db:new -- <description>`. Examiner verrous et coexistence des versions. Pour une modification à risque, préciser sauvegarde, restauration testable et correction en avant. Aligner Drizzle, schémas lintés et exposition API.

Vérifier la cible locale jetable avant `pnpm db:verify` qui la réinitialise. Consigner séparément les tests de concurrence, de reprise ou de restauration réellement exécutés.

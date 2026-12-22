---

name: ddd-architecture
description: "Concevoir ou revoir les frontières métier, invariants et dépendances d’une fonctionnalité Immo Suite selon ADR-010."
---

# Conception modulaire

Lire [ADR-010](../../../docs/adr/ADR-010-modular-design.md) et les [frontières du monorepo](../../../docs/architecture/monorepo.md). Identifier le produit, le vocabulaire de la spécification, le propriétaire de chaque écriture et les autres consommateurs. Pour un travail de modélisation approfondi, compléter avec `domain-driven-design`.

1. Partir d’un exemple valide et d’une transition interdite. Énoncer ce qui doit rester vrai à la validation de la transaction. Garder une règle simple dans une fonction pure.
2. Distinguer identité durable (entité) et égalité par valeur (objet-valeur). Limiter un agrégat aux changements qui doivent réussir ensemble. Référencer les autres par identifiant.
3. Placer la décision métier dans la tranche du produit. Le cas d’usage porte l’autorisation et coordonne les effets. Définir un port étroit dans son vocabulaire si un accès externe doit être isolé. Injecter l’adaptateur depuis la composition serveur, sans session globale.
4. Tracer les imports. Domaine sans Next, React, SQL ni SDK. Cas d’usage extrait vers domaine et ports, adaptateurs vers ports. Pour un autre contexte, passer par son contrat public et traduire ses valeurs à la frontière.
5. Pour un événement, nommer le fait passé, le consommateur réel, les données minimales et la garantie de livraison après validation. Justifier toute file ou reprise durable par le scénario de panne.

Vérifier la règle sans framework puis le contrat de chaque adaptateur. Expliquer pourquoi la découpe choisie suffit. Toute nouvelle décision durable suit le processus ADR.

---

name: solid-clean-code
description: "Évaluer ou simplifier une implémentation TypeScript du monorepo lors d’un refactoring, d’une extraction ou d’une revue de maintenabilité."
---

# Refactoriser sans déplacer les garanties

Repérer les appelants, les états d’erreur et le contrat observable. Avant une extraction délicate, figer le comportement dans un test. Garder les modifications fonctionnelles identifiables séparément.

- **S** — Nommer la décision. Séparer le décodage HTTP, la règle et le rendu lorsqu’ils changent pour des raisons différentes.
- **O** — Rechercher la variation concrète. Une fonction injectée peut suffire pour changer de fournisseur.
- **L** — Comparer les adaptateurs sur les mêmes exemples de refus, de conflit et de panne. Un double permissif peut masquer une régression.
- **I** — Fournir seulement la capacité nécessaire au consommateur. Éviter d’exposer tout un client SQL pour une projection.
- **D** — Faire définir le port par le cas d’usage et assembler les dépendances à la frontière serveur.

Vérifier les absences avec les options TypeScript strictes. Distinguer donnée absente, refus et panne interne avec des résultats explicites. Garder les traductions dans les catalogues.

Appliquer KISS et YAGNI en retirant les abstractions sans appelant. Appliquer DRY aux décisions qui évoluent ensemble. Avant suppression, inspecter exports, routes implicites, accès dynamiques, messages, tests et objets SQL. Contrôler les cycles et la compatibilité des consommateurs avec [les standards locaux](../../../docs/development/engineering-standards.md).

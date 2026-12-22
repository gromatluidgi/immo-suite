---

name: testing-strategy
description: "Choisir ou compléter les tests de non-régression, de contrat, d’isolation SQL et de parcours critiques du monorepo."
---

# Prouver la garantie au bon niveau

Lire [les tests existants](../../../docs/development/testing.md). Pour chaque critère, noter précondition, action, résultat observable, effet interdit et niveau qui peut réellement échouer.

| Garantie                       | Preuve                                                                                                                              |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Invariant, arrondi, entrée Zod | Vitest avec cas limites, valeurs invalides et exemple nominal                                                                       |
| Cas d’usage                    | Tester le port refusé, la panne et l’absence d’appel d’écriture. Comparer les adaptateurs sur le même contrat                       |
| Contrainte, privilège, RLS     | pgTAP dans `supabase/tests/` sur Supabase local. Vérifier les lignes finales avec des identités distinctes                          |
| Concurrence                    | Deux connexions synchronisées, résultats des deux transactions, état final et nombre d’effets                                       |
| Rendu et intégration           | Playwright sur les apps concernées, FR/EN, navigation clavier et états utiles. Réserver les comptes synthétiques à un backend isolé |
| Frontières                     | Inspecter imports et exports, dépendances transitives et graphe client. Distinguer revue manuelle et vérification automatisée       |

Pour un bug, reproduire l’échec avant correction quand possible puis rejouer le même test. Inclure les refus pertinents et le cas d’un membre de deux organisations. Les smoke tests actuels ne prouvent aucun parcours connecté. Rapporter les commandes, les résultats et les cas qui restent sans preuve.

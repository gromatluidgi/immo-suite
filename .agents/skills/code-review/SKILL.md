---

name: code-review
description: "Relire un diff ou une PR Immo Suite et effectuer la revue finale d’un changement avant livraison."
---

# Revue du changement

Partir du diff complet, y compris fichiers nouveaux, configuration et code généré. Relier chaque constat à un comportement affecté et à une preuve. Suivre les appelants au-delà des lignes modifiées.

- [ ] Périmètre accepté, vocabulaire, invariants et dépendances publiques respectés. Abstractions justifiées au regard de SOLID et absence de cycle.
- [ ] Entrées bornées, identités vérifiées, droits par opération et ressource, isolation du tenant et du produit jusque dans la base.
- [ ] Secrets, erreurs, caches, journaux et projections client examinés. Contrôles de sécurité et tests existants conservés.
- [ ] Concurrence, rejeu, panne partielle, compatibilité de migration et reprise couverts selon le risque.
- [ ] Volumes, index, répétition des requêtes, rendu, accessibilité et locales vérifiés pour les chemins concernés.
- [ ] Tests de comportement et de refus adaptés. Guides, ADR, exemples et kanban cohérents avec les changements.

Pour une revue demandée, présenter les régressions par impact avec fichier et ligne, scénario, conséquence et correction ciblée. Distinguer hypothèses, preuves et vérifications manquantes. Signaler explicitement une revue sans constat. Garder les détails sensibles dans le canal privé prévu par [SECURITY.md](../../../SECURITY.md).

---

name: feature-development
description: "Conduire une fonctionnalité Immo Suite du scénario accepté à la livraison vérifiée dans une app ou un package partagé."
---

# Livrer une tranche fonctionnelle

1. Lire [le guide de développement](../../../docs/development/feature-development.md), les instructions de l’app et sa documentation Next installée. Retrouver la carte et la spécification acceptée. Pour un changement substantiel, utiliser le [modèle de spécification](../../../docs/specs/feature-template.md). Isoler les décisions produit encore ouvertes.
2. Suivre un parcours comparable dans les routes, packages, migrations et tests. Nommer acteur, action, données sensibles, propriétaire et invariants. Écrire un exemple de succès, un refus et un échec technique.
3. Choisir la tranche la plus simple. Définir les contrôles serveur et SQL, les critères vérifiables et la stratégie de reprise avant de coder. Introduire règle, cas d’usage et adaptateurs selon le besoin réel.
4. Relier les entrées Next au contrat serveur. Vérifier validation, autorisation et absence de fuite. Couvrir les états utilisateur utiles, clavier et messages FR/EN.
5. Ajouter les preuves de chaque critère avec `testing-strategy`. Mettre à jour guides et carte concernée. Régénérer le kanban si sa source change.
6. Appliquer `code-review` et la définition de terminé du [guide central](../../../AGENTS.md). Corriger les écarts dans le périmètre et rejouer les contrôles concernés. Distinguer résultats observés, risques et décisions en attente.

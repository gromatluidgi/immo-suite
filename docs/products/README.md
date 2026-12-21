# Cap produit et onboarding

Cette page donne aux mainteneurs et aux agents Codex un point de départ commun pour comprendre Bailory, Syndory et Renovory. Elle distingue le cap produit connu, les domaines visibles dans le shell et le code réellement livré.

## Comment lire cette page

- Les objectifs ci-dessous reprennent le cadrage actuel du dépôt. Ils donnent une direction générale, pas un périmètre fonctionnel complet.
- Les domaines visibles dans la navigation sont des pistes à valider dans les PRD. Une entrée de menu ne prouve pas qu’une fonctionnalité existe ni que son périmètre est approuvé.
- Le code et la [carte du code](../architecture/code-map.md) décrivent l’état réellement implémenté. Le [Kanban](../roadmap/index.html) est la source du statut courant des travaux.
- Les décisions sur les utilisateurs, les workflows, les règles métier et le périmètre MVP doivent figurer dans le PRD de l’application concernée avant une implémentation métier substantielle.

## Direction des produits

| Produit      | Objectif connu                                                 | Application      |
| ------------ | -------------------------------------------------------------- | ---------------- |
| **Bailory**  | Gestion locative de biens immobiliers.                         | `apps/bailory/`  |
| **Syndory**  | Gestion de copropriété par des bénévoles.                      | `apps/syndory/`  |
| **Renovory** | Gestion de projets d’acquisition et de rénovation immobilière. | `apps/renovory/` |

### Bailory — gestion locative

**Cap :** aider à organiser la gestion locative des biens et des locations dans un espace cohérent.

**Domaines suggérés par la navigation actuelle :** biens, locataires, locations, loyers, comptabilité, fiscalité, documents et maintenance.

**À trancher dans le PRD :** les profils prioritaires (par exemple propriétaire ou gestionnaire), les parcours de location et d’encaissement, les règles de comptabilité et de fiscalité visées, ainsi que les responsabilités entre bailleur, locataire et prestataires.

### Syndory — copropriété bénévole

**Cap :** aider les personnes qui gèrent bénévolement une copropriété à coordonner ses informations, décisions, finances et travaux.

**Domaines suggérés par la navigation actuelle :** copropriétés, lots, copropriétaires, comptabilité, budgets, appels de fonds, assemblées générales, travaux et documents.

**À trancher dans le PRD :** les rôles des bénévoles et des copropriétaires, les décisions et validations à représenter, les parcours de budget et d’appels de fonds, ainsi que le suivi des assemblées et des travaux.

### Renovory — acquisition et rénovation

**Cap :** aider à suivre un projet immobilier depuis l’étude d’une opportunité jusqu’à la planification et au suivi de sa rénovation.

**Domaines suggérés par la navigation actuelle :** prospection, acquisitions, projets, budgets, travaux, planning, artisans, devis et documents.

**À trancher dans le PRD :** les profils porteurs de projet, les critères d’évaluation d’une acquisition, la structure des budgets, les étapes de chantier et les responsabilités de suivi entre les intervenants.

## État réel du dépôt

Les trois applications ont une base Next.js indépendante, des écrans d’authentification, un shell de navigation, des écrans de tableau de bord, et des fondations d’organisation et de session Supabase. Les modules métier listés ci-dessus ne sont pas encore implémentés : les routes génériques associées à la navigation affichent un état vide. La navigation partagée dans [`packages/core/src/products.ts`](../../packages/core/src/products.ts) centralise actuellement les noms, descripteurs, URL locales et entrées de menu.

Cela implique trois règles de lecture :

1. Une page, un lien, un libellé ou un état vide ne constitue pas une fonctionnalité métier.
2. Des données de démonstration ou financières fictives ne doivent pas masquer une capacité absente.
3. Le statut de chaque PRD ou tâche se suit dans le Kanban, sans recopier ici une information qui deviendrait vite périmée.

## Règles communes qui encadrent les trois produits

- Chaque application reste propriétaire de son domaine métier. Une logique ne rejoint `@immo/*` que si au moins deux consommateurs réels en ont besoin.
- Les espaces et organisations délimitent les données. Un identifiant, rôle ou droit envoyé par le navigateur ne vaut jamais autorisation ; le serveur retrouve l’utilisateur, vérifie l’appartenance et l’entitlement, puis PostgreSQL applique les contraintes et la RLS.
- Les règles métier doivent être explicites avant de produire des effets : cela concerne notamment les calculs financiers, les changements d’état, les droits de validation et les opérations irréversibles.
- Les montants utilisent des unités mineures entières ou `Decimal.js`/`numeric` avec un arrondi nommé. Un `number` JavaScript ne sert pas de vérité financière.
- Le français est la langue par défaut et l’anglais est la seconde langue. Toute interface livrée garde les deux catalogues à jour, les états accessibles et les commandes utilisables au clavier.
- Les données personnelles, documents privés et informations financières sont minimisés, protégés et absents des logs non nécessaires. Voir le [modèle de sécurité](../security/security-model.md) et la [protection des données](../security/data-privacy.md).

## Portes de validation avant une fonctionnalité

Avant d’implémenter du code métier, un humain ou un agent doit pouvoir répondre à ces questions dans un PRD ou une spécification liée au Kanban :

1. **Utilisateur et résultat :** qui accomplit quel travail, et comment saura-t-on que le résultat est utile ?
2. **Propriétaire :** pourquoi ce comportement appartient-il à Bailory, Syndory, Renovory ou à un package réellement partagé ?
3. **Périmètre :** quels scénarios sont inclus, exclus et reportés ? Une étiquette de navigation ne répond pas à cette question.
4. **Règles et permissions :** quelles validations métier s’appliquent, qui peut agir, dans quelle organisation, et quelles données restent privées ?
5. **Données et conséquences :** quelles données sont créées ou modifiées, quelles contraintes et migrations sont nécessaires, et que se passe-t-il en cas d’échec ou de doublon ?
6. **Preuve :** quels critères d’acceptation, tests, états UI et liens permettent de vérifier le comportement ?

Si une réponse dépend d’un choix de produit non encore validé, l’agent ne doit pas trancher silencieusement. Il peut comparer des options, préparer le PRD et poursuivre les tâches indépendantes, mais le code dépendant du choix attend une décision humaine. Cela s’applique notamment à un nouveau public cible, à un changement de périmètre, à une règle financière ou juridique, et au partage de données entre produits.

Une tâche passe à `done` lorsque ses critères d’acceptation sont satisfaits. Le shell ou la présence d’une route vide ne suffit pas. Pour une évolution importante, utiliser le [modèle de spécification](../specs/feature-template.md) et suivre le [workflow de développement](../development/feature-development.md).

## Ce que les contrôles peuvent détecter

| Contrôle                                        | Repère notamment                                                                                          | Ne prouve pas                                                               |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Biome, TypeScript, tests unitaires et builds    | Erreurs de formatage, lint, types, comportement testé et intégrité de compilation.                        | Que la fonctionnalité résout le bon problème produit.                       |
| Vérification des migrations, pgTAP et tests E2E | Incompatibilités de migration, violations SQL/RLS couvertes et régressions de parcours testées.           | Que tous les rôles, scénarios métier ou risques sont couverts.              |
| Workflow de sécurité et Secretlint              | Vulnérabilités de dépendances, secrets détectables et problèmes connus dans les workflows GitHub Actions. | L’absence de toute faille ou l’adéquation du périmètre produit.             |
| Revue humaine avec le PRD et le modèle de PR    | Dérive de scope, règles implicites, confusion entre une maquette et une capacité livrée.                  | Une garantie formelle si les références et critères ne sont pas renseignés. |

Les contrôles CI sont des filets techniques, pas un validateur automatique de la direction produit. Le modèle de PR demande donc le produit et sa spécification ou son entrée de roadmap ; le reviewer compare le changement à cette référence et à cette page.

## Parcours de prise en main

1. Lire les [instructions racine](../../AGENTS.md) et cette page.
2. Lire le [Kanban](../roadmap/index.html), le [code map](../architecture/code-map.md), puis les instructions et le code de l’application concernée.
3. Pour une capacité métier non spécifiée, traiter d’abord le PRD correspondant dans le Kanban. Ne pas extrapoler depuis la navigation.
4. Pour une feature définie, lire les standards, écrire/mettre à jour la spécification, puis réaliser les validations adaptées au comportement changé.

# Doctrine de développement

Choisir la conception la plus simple qui protège les règles métier, les données et les utilisateurs. Une fonctionnalité qui tient dans une fonction peut rester une fonction. Sa sécurité et son comportement en cas de concurrence doivent être aussi explicites que ceux d'un module complexe.

Ce guide s'adresse aux développeurs et aux agents IA. Il se copie seul dans un projet ou un monorepo. Garder les chemins réels, la pile technique, les commandes et les décisions propres au projet dans ses standards locaux.

**Accès rapide** · [Conception](#1-choisir-le-niveau-de-conception) · [DDD](#2-modéliser-le-métier-avec-le-ddd) · [Modules](#3-organiser-les-modules-et-leurs-dépendances) · [Sécurité](#4-protéger-chaque-opération) · [Exemple](#5-exemple-complet-pour-annuler-une-commande) · [Persistance](#6-choisir-les-garanties-de-persistance-et-de-reprise) · [Performance](#7-mesurer-avant-de-dimensionner) · [Tests](#8-outiller-et-tester-les-garanties) · [Concevoir](#checklist-de-conception) · [Relire](#checklist-de-revue-et-définition-de-terminé)

| Niveau           | Comment l'appliquer                                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Obligatoire**  | Garantir le résultat et fournir une preuve adaptée au risque. En cas de conflit, résoudre la contradiction avant de livrer.  |
| **Recommandé**   | Partir de cette solution. Expliquer le choix d'une autre approche dans la revue ou dans une décision d'architecture durable. |
| **Conditionnel** | Introduire le mécanisme uniquement quand le besoin décrit est observable.                                                    |

## Adopter la doctrine dans un projet

Copier le bloc suivant dans le guide du projet et le compléter avec les choix réels. Relier ce guide et la doctrine aux instructions des agents. Les chemins, les technologies et le cas de vente en ligne présentés plus loin servent d'exemples.

```markdown
## Application de la doctrine

- Applications déployables et responsabilités de chacune — …
- Emplacement des fonctionnalités et API publiques partagées — …
- Source d'identité vérifiée et point de décision des droits — …
- Données à isoler, contraintes et stratégie de concurrence — …
- Commandes de vérification locales et contrôles automatisés — …
- Décisions d'architecture et écarts motivés aux recommandations — …
```

## 1. Choisir le niveau de conception

**Obligatoire.** Avant de modifier le code, formuler un scénario vérifiable avec un acteur, une action, des préconditions et un résultat observable. Identifier le module responsable et les règles qui ne doivent jamais être violées, même pendant un échec. Faire trancher toute ambiguïté métier qui changerait les droits ou le résultat.

**Recommandé.** Commencer par un monolithe modulaire pour chaque application dont les fonctionnalités peuvent être déployées ensemble. Un monorepo peut héberger plusieurs applications indépendantes. Découper chacune par capacité métier et rendre explicites les échanges entre modules.

| Besoin observé                        | Conception de départ                                                            | Quand aller plus loin                                                               |
| ------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Saisir et consulter une donnée simple | Une tranche verticale avec entrée validée, autorisation, requête ciblée et test | Une règle évolue ou plusieurs entrées répètent la même décision                     |
| Faire respecter une transition métier | Un cas d'usage nommé, une règle isolée et une écriture conditionnelle           | Plusieurs objets doivent rester cohérents ensemble                                  |
| Protéger des règles interdépendantes  | Un agrégat limité à ce qui doit rester cohérent dans la transaction             | Une autre capacité peut réagir après validation de la transaction                   |
| Découpler un traitement lent          | Un travail asynchrone avec reprise et déduplication                             | Une contrainte de déploiement, de charge ou d'exploitation indépendante est mesurée |

**Conditionnel.** Avant d'extraire un service, documenter la contrainte, les mesures, le contrat entre les deux parties, le propriétaire des données et la conduite à tenir en cas de panne réseau. Comparer ce coût à celui d'une optimisation dans le processus existant.

Trois questions guident la revue de conception.

- **KISS** — Une autre personne peut-elle retrouver la règle et ses effets en suivant un chemin court dans le code ?
- **YAGNI** — Quel appelant ou scénario actuel justifie cette interface, cette dépendance ou ce dossier ?
- **DRY** — Ces deux portions de code expriment-elles une même décision qui doit toujours évoluer ensemble ? Deux règles semblables appartenant à des contextes différents peuvent diverger.

## 2. Modéliser le métier avec le DDD

**Recommandé.** Avec le Domain-Driven Design (DDD), partir des termes qu'emploient les personnes qui font le travail. Nommer les actions avec des verbes précis, par exemple `CancelOrder`. Employer les mêmes mots dans la spécification, le code et les tests. Investir l'effort de modélisation là où les règles distinguent le produit. Pour une capacité générique, évaluer d'abord une solution existante.

Un **contexte délimité** définit où un vocabulaire et un modèle restent valables. Dans la vente, une commande porte un engagement commercial. Dans la logistique, sa référence identifie le travail à préparer. Décrire qui produit chaque information, qui la consomme et comment l'adaptateur traduit les données étrangères. Le logiciel de livraison peut ainsi changer ses codes de statut sans dicter ceux de la vente.

**Conditionnel.** Choisir les outils tactiques d'après la règle à protéger.

| Question métier                                               | Outil                                               | Exemple                                                                                    |
| ------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Reconnaît-on le même objet après modification ?               | Entité avec identité stable                         | Une commande conserve son numéro quand elle change d'état.                                 |
| Deux valeurs égales sont-elles interchangeables ?             | Objet-valeur immuable                               | Un montant associe quantité exacte et devise, avec une règle d'arrondi nommée.             |
| Qu'est-ce qui doit toujours rester cohérent ensemble ?        | Agrégat avec une racine responsable des changements | La commande contrôle ses lignes et interdit une modification après expédition.             |
| Comment exprimer une décision qui dépend de plusieurs faits ? | Politique métier testable                           | Une politique évalue un délai d'annulation et les exceptions prévues au contrat.           |
| Quel fait passé intéresse un autre traitement ?               | Événement métier immuable                           | `OrderCancelled` peut déclencher une libération de stock après validation de l'annulation. |

Garder les agrégats petits, référencer les autres par identifiant et préciser les délais acceptables entre deux traitements. Si un événement traverse un contexte, publier un contrat d'intégration explicite avec les seules données nécessaires. Une transition fixe peut rester une constante ou une fonction pure.

## 3. Organiser les modules et leurs dépendances

**Obligatoire.** Chaque module possède ses règles et ses écritures. Les autres modules passent par son API publique. Interdire les cycles, les imports de chemins privés et les modifications directes des tables d'un voisin. Exposer uniquement les opérations utiles et séparer les exports serveur de ceux accessibles au navigateur.

**Recommandé.** Employer l'architecture hexagonale pour isoler les décisions métier des entrées et sorties. Un port décrit une capacité requise. Un adaptateur la réalise avec l'outil choisi. Les flèches du schéma indiquent les dépendances du code, indépendamment de l'ordre des appels.

```mermaid
flowchart TD
    Entry["Point d'entrée"] --> Presentation["Présentation"]
    Entry --> Composition["Composition serveur"]
    Presentation --> Application["Cas d'usage"]
    Application --> Domain["Domaine"]
    Application --> Ports["Ports de l'application"]
    Infrastructure["Adaptateurs sortants"] --> Ports
    Infrastructure --> Domain
    Infrastructure --> Tools["Pilotes et services externes"]
    Composition --> Application
    Composition --> Infrastructure
```

| Responsabilité | Peut dépendre de                                       | À garder ailleurs                                      |
| -------------- | ------------------------------------------------------ | ------------------------------------------------------ |
| Domaine        | Langage, types et règles métier                        | HTTP, session, ORM, composants d'interface             |
| Application    | Domaine et ports nécessaires au cas d'usage            | SQL, SDK du fournisseur, détails d'affichage           |
| Infrastructure | Ports, types métier, pilotes et services externes      | Décision métier implicite dans un adaptateur           |
| Présentation   | Contrat public du cas d'usage, validation et framework | Accès direct aux données contournant les autorisations |
| Composition    | Cas d'usage et adaptateurs concrets                    | Identité mutable partagée entre requêtes               |

Voici une organisation possible quand toutes ces responsabilités existent. Créer seulement les fichiers qui portent du code utile. Une fonctionnalité élémentaire peut regrouper plusieurs responsabilités dans un fichier en préservant les contrôles.

```text
src/
  features/
    orders/
      domain/           règles de la commande
      application/      cas d'usage, ports et résultats
      infrastructure/   accès aux données et traductions de formats
      presentation/     entrées, validation et rendu
      composition       assemblage des dépendances serveur
      public            opérations accessibles aux autres modules
```

Partager une bibliothèque quand plusieurs consommateurs réels ont besoin de la même garantie. Garder un propriétaire, une API et des tests de contrat. Éviter qu'un répertoire partagé accumule des règles sans contexte.

### Appliquer SOLID et séparer lectures et écritures

**Recommandé.** Vérifier les cinq principes SOLID sur un cas concret avant d'ajouter une abstraction.

| Principe                       | Question de revue                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| S — Responsabilité unique      | Une modification du format HTTP peut-elle rester dans l'adaptateur d'entrée ?                           |
| O — Ouvert à l'extension       | Peut-on brancher un autre stockage sur le port existant en conservant la règle métier ?                 |
| L — Substitution               | Chaque adaptateur respecte-t-il les mêmes garanties d'isolation, de concurrence et d'erreur ?           |
| I — Ségrégation des interfaces | L'annulation reçoit-elle seulement la capacité d'annuler, sans droit de suppression générale ?          |
| D — Inversion des dépendances  | Le cas d'usage définit-il son besoin dans son vocabulaire et reçoit-il l'implémentation par injection ? |

Assembler les dépendances manuellement au point de composition. Préférer un port spécialisé tel que `cancelPendingOwnedBy` à un dépôt générique offrant toute opération CRUD.

**Conditionnel.** Utiliser un CQRS léger quand les lectures et les écritures ont des besoins différents. Une commande comme `CancelOrder` protège une transition. Une requête comme `ListMyOrders` renvoie une projection paginée des seuls champs autorisés. Les deux peuvent utiliser la même base. Séparer les stockages exige un besoin mesuré et une règle explicite de fraîcheur des données.

## 4. Protéger chaque opération

**Obligatoire.** Refuser par défaut et vérifier les droits sur chaque opération et chaque ressource protégée, y compris en lecture. Un UUID, un bouton masqué et une page déjà authentifiée ne prouvent aucun droit. Voir les [recommandations OWASP sur l'autorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

```mermaid
flowchart LR
    Input["Entrée externe"] --> Parse["Valider les données"]
    Parse --> Identity["Vérifier l'identité côté serveur"]
    Identity --> Access["Autoriser le cas d'usage"]
    Access --> Rule["Appliquer la règle métier"]
    Rule --> Write["Écriture conditionnelle"]
    Write --> Store["Contraintes et isolation en base"]
```

Ce schéma suit une mutation réussie. Tout refus interrompt l'opération avant son effet. Répartir les contrôles pour que l'ajout d'un second point d'entrée conserve les mêmes garanties.

| Frontière                       | Garantie à vérifier                                                                                                                                               |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entrée publique, tâche, webhook | Valider forme, taille et valeurs. Authentifier la source selon le canal, avant de traiter le contenu métier.                                                      |
| Identité                        | Résoudre la session ou le compte de service côté serveur à chaque invocation. Les identifiants fournis par le client servent uniquement à sélectionner une cible. |
| Cas d'usage                     | Exiger une identité vérifiée et décider des droits sur l'action, l'organisation et la ressource. Un appel direct doit rester protégé.                             |
| Domaine                         | Refuser une transition interdite même quand l'acteur possède tous les droits nécessaires.                                                                         |
| Persistance                     | Restreindre la lecture ou l'écriture au périmètre autorisé. Lier les paramètres et rejeter tout filtre requis absent.                                             |
| Base de données                 | Appliquer les contraintes, les privilèges minimaux et, si disponibles, des politiques d'isolation des lignes.                                                     |
| Sortie                          | Ne renvoyer que les champs autorisés. Protéger aussi les exports, fichiers, caches et journaux.                                                                   |

Pour une application multi-organisation, rattacher chaque donnée privée à son organisation. Inclure ce périmètre dans les références entre données, les accès et les tests. Une appartenance à plusieurs organisations exige de vérifier celle dans laquelle l'action est demandée.

Garder les secrets hors du dépôt, des réponses et du code client. Adapter la limitation des requêtes aux opérations exposées. Tracer les opérations sensibles avec un identifiant de corrélation, une action et un résultat, sans jeton, mot de passe, contenu privé ni charge utile complète.

## 5. Exemple complet pour annuler une commande

**Hypothèse fictive.** Dans l'organisation active, un client autorisé peut annuler ses propres commandes en attente. L'expédition et l'annulation s'excluent. Une seconde annulation doit rester sans effet. Les extraits sont du pseudo-code typé et du SQL paramétré à adapter au projet.

### Règle, ports et cas d'usage

Le domaine définit la seule transition d'annulation. Le port d'accès résout l'identité de la requête et vérifie l'appartenance, les droits sur l'application et la permission d'annuler dans l'organisation sélectionnée. Le port d'écriture impose la propriété de la commande et son état au moment de la modification.

```text
const cancellation = { from: "pending", to: "cancelled" }

type Scope = { actorId: UserId, organizationId: OrganizationId }
type Denial = "UNAUTHENTICATED" | "ORDER_UNAVAILABLE"
type CancelResult = "CANCELLED" | Denial

port Access
  authorizeCancellation() -> Scope | Denial

port OrderCancellation
  cancelPendingOwnedBy(orderId: OrderId, scope: Scope) -> Boolean

function makeCancelOrder(access: Access, orders: OrderCancellation)
  return function cancelOrder(orderId: OrderId) -> CancelResult
    scope = access.authorizeCancellation()
    if scope is Denial
      return scope
    if orders.cancelPendingOwnedBy(orderId, scope)
      return "CANCELLED"
    return "ORDER_UNAVAILABLE"
```

Le port d'accès renvoie `UNAUTHENTICATED` pour une session absente ou sans identifiant valide. Une identité vérifiée dont les droits sont insuffisants reçoit `ORDER_UNAVAILABLE`. Le serveur construit le périmètre à chaque appel. Aucun appelant ne peut fournir un propriétaire ou un rôle à `cancelOrder`.

### Persistance et concurrence

Une sauvegarde sans condition peut écraser une mise à jour intervenue depuis la lecture.

| Instant | Requête A                                      | Requête B                                    |
| ------- | ---------------------------------------------- | -------------------------------------------- |
| 1       | Lit une commande en attente                    |                                              |
| 2       |                                                | Expédie la commande et valide la transaction |
| 3       | Écrit « annulée » à partir de sa copie périmée |                                              |

L'adaptateur vérifie les paramètres obligatoires, puis exécute une seule écriture. L'exemple suppose une clé unique sur `(organization_id, id)`. Les valeurs des paramètres proviennent de l'identifiant validé, du périmètre vérifié et des deux constantes de transition du domaine.

```sql
UPDATE orders
SET status = :to_status
WHERE organization_id = :organization_id
  AND id = :order_id
  AND owner_id = :actor_id
  AND status = :from_status;
```

Pour l'annulation, lier `:from_status` à `pending` et `:to_status` à `cancelled`. Chaque chemin concurrent, y compris l'expédition, doit imposer ses propres droits et son état de départ. Ici, l'expédition exige également `pending` avant d'écrire `shipped`.

- Une ligne modifiée et une transaction validée donnent un succès.
- Zéro ligne modifiée donne un résultat indisponible commun aux cas d'absence, de mauvais propriétaire ou d'état incompatible. Éviter une seconde lecture qui révélerait le motif.
- Une erreur du pilote ou une violation inattendue de l'unicité constitue un échec technique. Annuler la transaction en cours.

Vérifier le comportement du moteur au niveau d'isolation utilisé. Par exemple, [PostgreSQL en mode Read Committed](https://www.postgresql.org/docs/current/transaction-iso.html) réévalue le prédicat sur la ligne mise à jour après validation de l'écriture concurrente. Ce filtre protège les valeurs de la ligne. Si une permission modifiable dans une autre table doit rester valide jusqu'à l'écriture, la protéger aussi au niveau de la base avec une stratégie transactionnelle adaptée.

### Composition et point d'entrée

```text
function handleCancellation(request: Request) -> Response
  orderId = parseOrderId(request.input)
  if orderId is invalid
    return publicError("INVALID_INPUT")

  try
    access = serverAccessFor(request)
    orders = sqlOrderCancellation(databaseFor(request), cancellation)
    cancelOrder = makeCancelOrder(access, orders)
    result = cancelOrder(orderId)
    return publicResponse(result)
  catch unexpected
    logFailure(request.correlationId, "CancelOrder", safeCategory(unexpected))
    return publicError("TECHNICAL_ERROR")
```

Le point d'entrée valide les données et déclenche la vérification serveur via le cas d'usage avant toute mutation. La composition fournit un accès aux données limité à la requête. Une API et une action d'interface peuvent partager le même cas d'usage sans réimplémenter sa politique. Actualiser les vues concernées après validation de la transaction. Une panne de rafraîchissement doit pouvoir être traitée sans rejouer aveuglément la mutation.

## 6. Choisir les garanties de persistance et de reprise

**Obligatoire.** Définir les clés, la nullabilité, les références, les contraintes d'unicité et les limites de transaction. Identifier les autres opérations susceptibles de modifier la même donnée. Pour un montant, conserver la devise et utiliser des unités mineures entières ou un type décimal exact avec un arrondi explicite.

**Conditionnel.** Choisir le mécanisme d'après le risque identifié.

| Risque                                              | Mécanisme                                                                                                  | Preuve attendue                                                                                               |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Deux transitions d'une même ligne                   | Écriture conditionnelle sur l'état et le périmètre                                                         | Une seule transition incompatible peut réussir.                                                               |
| Modification d'une copie périmée                    | Verrouillage optimiste avec version attendue et incrément atomique par chaque auteur                       | Une ancienne version produit un conflit explicite.                                                            |
| Invariant réparti sur plusieurs lignes              | Contrainte, transaction avec verrouillage ordonné ou isolation sérialisable selon l'invariant              | Deux transactions concurrentes ne peuvent pas valider un état interdit.                                       |
| Rejeu d'un paiement, d'une commande ou d'un webhook | Clé d'idempotence bornée à l'acteur, au périmètre et à l'opération, avec trace durable du résultat         | Le même appel retrouve son résultat sans doubler l'effet. Une même clé avec un contenu divergent est refusée. |
| Événement à livrer après un changement durable      | Transactional Outbox, où la modification et le message à publier sont enregistrés dans la même transaction | Une reprise après panne republie le message si nécessaire. Le consommateur déduplique les livraisons.         |

Une transaction locale ne peut pas annuler un effet externe déjà produit. Prévoir une clé stable chez le fournisseur ou une réconciliation avant de réessayer un appel dont l'issue est inconnue. Limiter les reprises aux erreurs transitoires identifiées, avec un nombre borné de tentatives. Rejouer la transaction complète quand le moteur l'exige.

Pour une migration incompatible avec l'application encore déployée, ajouter la nouvelle structure, migrer et contrôler les données, puis retirer l'ancienne structure après bascule de tous les lecteurs et auteurs. Tester cette séquence sur un environnement isolé.

### Traiter les erreurs

**Obligatoire.** Distinguer une décision métier d'une défaillance technique. Retourner les résultats attendus sous forme de types explicites. Traduire les codes en messages utiles à la frontière de présentation. Garder les détails techniques dans des journaux filtrés.

| Situation                              | Réponse utile                                                                                      |
| -------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Entrée invalide                        | Indiquer le champ corrigeable sans recopier de valeur sensible.                                    |
| Identité absente                       | Proposer de se reconnecter.                                                                        |
| Ressource inaccessible                 | Employer une réponse uniforme si l'existence doit rester privée.                                   |
| Conflit visible par un acteur autorisé | Inviter à relire l'état courant avant de décider à nouveau.                                        |
| Panne inattendue                       | Donner une réponse générique et une référence de diagnostic. Vérifier l'issue avant toute reprise. |

## 7. Mesurer avant de dimensionner

**Recommandé.** Décrire le problème avec une mesure de référence, un objectif et des conditions reproductibles. Comparer les résultats après le changement et vérifier les effets sur la sécurité et le coût d'exploitation.

| Symptôme observé               | Première action                                                                                                                              |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Listes lentes ou volumineuses  | Mesurer le plan de requête, limiter les colonnes, paginer avec un ordre stable et indexer les filtres utiles.                                |
| Connexions saturées            | Dimensionner le pool en tenant compte du nombre total d'instances et des limites du serveur.                                                 |
| Lectures répétitives coûteuses | Définir la durée de fraîcheur et l'invalidation. Isoler les clés par périmètre d'accès et revérifier les droits, y compris après révocation. |
| Traitements longs              | Déporter le travail dans une file avec suivi d'état, reprise bornée et traitement des échecs définitifs.                                     |
| Besoin de plusieurs instances  | Sortir l'état utilisateur du processus et vérifier qu'une requête peut être traitée par n'importe quelle instance autorisée.                 |

**Conditionnel.** Ajouter des métriques et des traces ciblées pour distinguer temps d'attente, temps de traitement, refus, erreurs et conflits. Éviter les identifiants personnels dans les dimensions de métriques.

## 8. Outiller et tester les garanties

**Recommandé.** Choisir un outil par responsabilité avec une commande reproductible en local et en intégration continue (CI). Les exemples sont interchangeables. Les règles effectivement activées et les contrôles manuels doivent être identifiables dans le projet.

| Responsabilité       | Exemple d'application                                                                                                                                                                                                 |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Typage et validation | En TypeScript, activer `strict`, vérifier les accès indexés, les propriétés optionnelles, les retours, les redéfinitions et les erreurs inconnues. Valider les entrées à l'exécution avec un schéma, par exemple Zod. |
| Formatage et analyse | Biome ou une combinaison ESLint et Prettier. Vérifier séparément les imports privés, les dépendances interdites et les cycles avec des règles adaptées au projet.                                                     |
| Tests                | Un moteur de tests unitaires comme Vitest, une base éphémère du moteur cible et des parcours navigateur avec un outil comme Playwright.                                                                               |
| Livraison            | Installer depuis un verrou de dépendances, analyser les secrets et dépendances, vérifier le format, les types, les tests, les migrations applicables et la construction du livrable.                                  |

**Obligatoire.** Tester la propriété au niveau où elle peut réellement échouer. Un double de test suffit pour une décision pure. Exécuter un contrat commun contre les adaptateurs, puis vérifier les contraintes et la concurrence sur une instance isolée du moteur cible. Réserver les tests de bout en bout aux parcours dont l'assemblage est critique.

### Scénarios de référence pour l'annulation

Cette matrice décrit des tests à écrire. Elle ne constitue pas un compte rendu d'exécution.

| Cas                                            | Niveau                              | Résultat attendu                                                                                                 |
| ---------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 1. Propriétaire autorisé, commande en attente  | Intégration et parcours utilisateur | Une ligne annulée et un succès visible après validation.                                                         |
| 2. Aucune session                              | Cas d'usage                         | `UNAUTHENTICATED`, aucun appel d'écriture.                                                                       |
| 3. Session sans identifiant valide             | Adaptateur d'identité               | Même refus, sans créer de périmètre.                                                                             |
| 4. Donnée d'entrée invalide                    | Point d'entrée                      | `INVALID_INPUT`, aucune mutation.                                                                                |
| 5. Commande absente ou appartenant à un tiers  | Intégration                         | Même réponse `ORDER_UNAVAILABLE` dans les deux cas, aucune modification.                                         |
| 6. Propriétaire changé avant l'écriture        | Intégration                         | L'ancien propriétaire ne peut plus annuler.                                                                      |
| 7. Expédition validée en premier               | Concurrence                         | L'état reste `shipped`.                                                                                          |
| 8. Annulation validée en premier               | Concurrence                         | L'état reste `cancelled`.                                                                                        |
| 9. Deux annulations                            | Concurrence                         | Un seul succès et un seul effet métier.                                                                          |
| 10. Cible dans une autre organisation          | Intégration et autorisation         | Aucune lecture ni écriture hors périmètre, même pour un membre des deux organisations agissant dans la première. |
| 11. Action, API et appel direct du cas d'usage | Contrat d'autorisation              | À droits identiques, même décision, y compris en cas de refus.                                                   |
| 12. Échec technique de l'écriture              | Intégration                         | Aucun succès annoncé, aucune donnée interne divulguée, diagnostic possible.                                      |

Pour les cas 7 à 9, utiliser deux connexions et synchroniser le début des écritures pour maîtriser leur ordre. Contrôler les réponses des deux acteurs, l'état final et les effets secondaires après validation. Une simulation séquentielle ou une base en mémoire ne démontre pas la concurrence réelle du moteur cible.

## 9. Décider, documenter et livrer

**Obligatoire.** Documenter les choix durables dans une décision d'architecture (ADR) avec contexte, options, décision, conséquences et motif de réexamen. Si la décision change, la remplacer par une nouvelle ADR liée à la précédente. Maintenir les guides d'utilisation et les contrats avec le code.

Pour une dette acceptée, préciser le risque, le responsable du suivi et le critère de résolution. Avant une suppression, contrôler les appels directs, les exports, les conventions du framework, les accès dynamiques, les contrats externes et les objets de base de données.

### Checklist de conception

- [ ] L'acteur, le résultat, les refus et les critères d'acceptation sont illustrés par des exemples.
- [ ] Le contexte, les mots métier et le propriétaire des données sont identifiés.
- [ ] La solution minimale et la raison de chaque abstraction sont explicites.
- [ ] Les entrées, les droits par ressource et le périmètre d'isolation sont définis.
- [ ] Les invariants, écritures concurrentes, reprises et effets externes ont une stratégie vérifiable.
- [ ] Les tests, la compatibilité des changements et les mesures de succès sont prévus.

### Checklist de revue et définition de terminé

- [ ] Le changement répond au scénario accepté et reste dans le périmètre convenu.
- [ ] Les API publiques, le sens des dépendances et la séparation client-serveur sont respectés.
- [ ] Chaque point d'entrée applique les contrôles requis. Les refus et les accès croisés sont testés.
- [ ] Les données restent cohérentes après erreur, conflit ou rejeu. Les journaux et messages préservent la confidentialité.
- [ ] Les parcours concernés couvrent les états de chargement, de succès, d'absence et d'erreur, ainsi que l'accessibilité et les langues prévues.
- [ ] Les dépendances et le code inutilisés ont été recherchés. Les guides, décisions et contrats reflètent le changement.
- [ ] Les contrôles exécutés, leurs résultats, les vérifications manquantes et les risques restants sont consignés.

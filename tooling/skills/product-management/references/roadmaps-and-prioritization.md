# Product roadmaps and prioritization

## Keep strategy and delivery views distinct

A **product roadmap** is an audience-facing view of product direction: the outcomes or problems to pursue, why they matter, the initiatives being explored or committed to, and the uncertainty around timing. A **delivery plan/backlog** decomposes an initiative into requirements, epics, stories, and tasks for execution.

For ImmoSuite, `docs/roadmap/index.html` is currently the cross-product activity Kanban. Use it for activity status and links. Its columns do not represent validated product strategy or a promise to customers. When product PRDs mature, initiatives can be linked to their delivery tasks without turning every task into a roadmap item.

## Prioritize opportunities

Compare opportunities using the factors that matter to the decision:

- user outcome and reach of the problem;
- strategic fit and differentiation;
- evidence strength and confidence;
- usability and feasibility, including operational, security, privacy, migration, and accessibility cost;
- effort, dependencies, capacity, risk, and cost of delay;
- learning value and reversibility.

Use RICE only when its inputs can be estimated consistently: reach over a named time period, impact on a named outcome, confidence grounded in evidence, and effort including design, engineering, QA, operations, and dependencies. `(Reach × Impact × Confidence) ÷ Effort` is a comparison aid, not an objective truth. Preserve the assumptions and rationale; do not manufacture a score to create false precision. Other frameworks are optional and similarly do not replace judgment.

When recommending an order, explain the trade-off, what is being deferred, the main uncertainty, and what evidence would change the ranking. Keep `unset` priority when no authorized decision has set it. Do not convert an estimate or a ranking into a delivery date.

## Build a roadmap

1. Start from product strategy and measurable customer/business outcomes, not a list of requested features.
2. Group related work into outcome-level initiatives, themes, or problem areas. Keep detailed requirements and implementation tasks in linked delivery artifacts.
3. Choose a view and level of detail for a specific audience: product/engineering teams need context and dependencies; executives need strategic outcomes and investment choices; customers need a clear, generalized statement of direction. Do not expose confidential details in an external view.
4. State horizon and confidence honestly. `Now / Next / Later`, quarters, or time windows can communicate relative intent. Hard dates imply a commitment and require a real constraint, validation, and owner.
5. Show why each initiative is prioritized, what outcome it targets, important dependencies/risks, and what remains uncertain.
6. Link roadmap initiatives to PRDs and delivery work so a person can trace strategy to execution without placing detailed tasks on the roadmap.
7. Review when evidence, capacity, dependencies, strategy, or risk changes and on a lightweight cadence appropriate to the volatility. Update the source once and make it easy to find; do not continuously thrash or leave it stale.

## Present the roadmap

Tailor the story to the audience. A clear presentation usually moves through:

1. the user/customer problem and product objective;
2. the strategy and success measures;
3. selected initiatives and why they rank this way;
4. progress, dependencies, assumptions, and confidence;
5. trade-offs, deferred scope, and decisions or feedback needed.

Avoid buzzwords, unsupported business cases, and false certainty. Distinguish commitments from forecasts and hypotheses. Explain changes to the plan, not only the current status. Use visuals to make direction and dependencies easier to understand, and provide an asynchronous written source or walkthrough when stakeholders are distributed.

## Keep the Kanban useful

For the ImmoSuite board, use the schema and status definitions in `docs/roadmap/README.md`. Keep stable IDs, explicit acceptance criteria, verified links, honest blockers, and updated dates. Do not invent task owners, estimates, deadlines, or priorities. `done` means the acceptance criteria are met, not that an empty route exists or an idea has been discussed.

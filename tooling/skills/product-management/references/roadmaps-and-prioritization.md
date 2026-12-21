# Product roadmaps and prioritization

## Keep strategy and delivery views distinct

A **product roadmap** is an audience-facing view of product direction: the outcomes or problems to pursue, why they matter, the initiatives being explored or committed to, and the uncertainty around timing. A **delivery plan/backlog** decomposes an initiative into requirements, epics, stories, and tasks for execution.

When a project already has a task board or backlog, use it for delivery status and links. Do not treat task order, board columns, or issue dates as validated product strategy or a customer promise. Link product initiatives to delivery work without turning every task into a roadmap item.

## Prioritize opportunities

Compare opportunities using the factors that matter to the decision:

- user outcome and reach of the problem;
- strategic fit and differentiation;
- evidence strength and confidence;
- usability and feasibility, including operational, security, privacy, migration, and accessibility cost;
- effort, dependencies, capacity, risk, and cost of delay;
- learning value and reversibility.

Use RICE only when its inputs can be estimated consistently: reach over a named time period, impact on a named outcome, confidence grounded in evidence, and effort including design, engineering, QA, operations, and dependencies. `(Reach × Impact × Confidence) ÷ Effort` is a comparison aid, not an objective truth. Preserve the assumptions and rationale; do not manufacture a score to create false precision. Other frameworks are optional and similarly do not replace judgment.

When recommending an order, explain the trade-off, what is being deferred, the main uncertainty, and what evidence would change the ranking. Mark priority as undecided when no authorized owner has set it. Do not convert an estimate or a ranking into a delivery date.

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

## Portfolio and product operations

At portfolio level, compare investment choices using strategic contribution, customer outcomes, product health, uncertainty, dependency risk, and available capability. Make explicit what receives less investment when capacity is finite. Avoid a single score that hides different product maturity, user value, or risk; preserve the rationale and revisit it when evidence changes.

Product operations should make good product decisions easier to repeat: clarify decision rights, keep a small set of canonical artifacts, maintain shared definitions for outcomes and measures, and establish review cadences that match the decision's volatility. Add a process, role, or tool only when it solves a real coordination or information gap. Keep operating activity tied to product outcomes rather than treating ceremony or reporting volume as success.

## Keep the Kanban useful

For an existing task board, follow its schema and status definitions. Keep stable identifiers, explicit acceptance criteria, verified links, honest blockers, and current dates. Do not invent owners, estimates, deadlines, or priorities. A task is complete when its acceptance criteria are met, not when an idea has merely been discussed.

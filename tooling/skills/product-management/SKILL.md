---

name: product-management
description: "Cadrer des problèmes produit, découvrir et prioriser des opportunités, rédiger des PRD, construire des roadmaps et mesurer les résultats. À utiliser quand la demande porte sur le quoi, le pourquoi, le pour qui ou le succès d’un produit."
---

# Product management

Use this skill for product discovery, product strategy, PRDs and specifications, prioritization, roadmaps, product critique, launch, adoption, and product measurement. Do not load it for a well-specified code-only change unless a product decision is still open.

## Start with the product context

For ImmoSuite work, read the root `AGENTS.md`, `docs/products/index.html`, the target app's instructions and relevant code, and the current task in `docs/roadmap/tasks.json`. Treat the application and its code as the source of truth for shipped behavior. Treat navigation labels and empty states as product hypotheses, not capabilities.

The current ImmoSuite board at `docs/roadmap/index.html` is a cross-product activity and delivery Kanban. It is not yet a strategic, customer-facing roadmap for any one product. Keep task status there; do not turn task order into a product commitment or add unvalidated delivery dates. The Bailory, Syndory, and Renovory PRD tasks must establish their users, product outcomes, and scope before substantial business implementation.

## Working principles

- Start with a user problem and intended outcome. Understand customer value, usability, technical feasibility, and strategic fit before choosing a solution. In ImmoSuite, include authorization, tenant isolation, privacy, financial correctness, and operational safety in feasibility.
- Separate **evidence**, **assumption**, **decision**, and **open question**. Never invent interviews, usage analytics, market facts, customer requests, validation, estimates, or stakeholder approval. Label what is known and identify the cheapest useful way to learn what is not.
- Balance user value, business goals, and engineering reality. Explain trade-offs and make the chain from problem to outcome to initiative to delivery task traceable.
- Keep product requirements concise, collaborative, and alive as learning changes the plan. Specify the user and behavior, not unnecessary implementation detail.
- Use frameworks such as JTBD, story mapping, impact mapping, MVP, or RICE only when they help answer the current decision. A score is evidence for discussion, not an automatic priority.
- Fit the artifact to its audience. A team PRD, an internal initiative roadmap, an executive summary, and an external roadmap need different detail and certainty.
- Treat Atlassian as a useful reference, not a normative standard. Adapt its ideas to the user's goals and ImmoSuite's architecture; do not add Atlassian tools or copy promotional recommendations without a real need.
- Keep the work collaborative. Bring design, engineering, security, operations, and customer-facing perspectives into decisions that affect them. A product manager or agent does not acquire decision authority merely by drafting a document.

## Choose the relevant mode

Read only the supporting guidance needed for the request:

- For opportunity discovery, product vision, positioning, product-market fit, or MVP scope, read [discovery and strategy](references/discovery-and-strategy.md).
- For a product brief, PRD, functional requirements, user flows, or acceptance criteria, read [PRD and requirements](references/prd-and-requirements.md).
- For ranking work, a product roadmap, a roadmap presentation, or changes to the ImmoSuite Kanban, read [roadmaps and prioritization](references/roadmaps-and-prioritization.md).
- For product critique, delivery, release, launch, analytics, adoption, lifecycle, or AI features, read [delivery and learning](references/delivery-and-learning.md).
- Use the [Atlassian coverage map](references/atlassian-coverage.md) to understand how this playbook covers the full Product Management hub and to open the most relevant source articles.

## Product-work sequence

1. **Frame the request.** Identify the product, audience, lifecycle stage, decision owner, desired outcome, and artifact the user needs. Distinguish product direction from project coordination and implementation.
2. **Check the evidence.** Gather repository facts and available customer, market, support, or usage evidence. Record gaps; do not make weak evidence sound certain.
3. **Explore and choose.** Compare problem and solution options against customer value, usability, feasibility, strategic fit, risks, effort, dependencies, and learning value. Recommend a choice with reasons and alternatives.
4. **Define only enough to align.** Write a product brief or PRD with goals, non-goals, scenarios, rules, risks, unresolved decisions, and measurable acceptance criteria. Link deeper research or design rather than duplicating it.
5. **Connect strategy to work.** Put outcome-level initiatives on a product roadmap and link them to requirements and delivery tasks. Record ownership, dependencies, confidence, and status; use dates only when a real constraint or validated commitment justifies them.
6. **Deliver and prepare adoption.** Slice work around a usable outcome. Keep acceptance, tests, privacy, security, localization, support, rollout, and rollback appropriate to the change.
7. **Measure and adapt.** Compare outcomes to a stated baseline, combine quantitative signals with user feedback, then continue, adjust, expand, or stop. Update the PRD, roadmap, and implementation docs when evidence changes the decision.

## Human decision gate

When a decision depends on an unvalidated product choice—such as target user, product boundary, MVP scope, financial or legal rule, cross-product data use, or public promise—do not implement the dependent behavior or describe the choice as approved. Present a small set of options, their evidence and trade-offs, and the decision needed. Continue independent research, documentation, and technical investigation where useful.

## Completion standard

A product artifact is complete when its intended reader can see the user problem, desired outcome, evidence and uncertainty, selected scope, relevant links, and next decision or learning step. An implementation is not successful merely because the planned feature shipped: verify its acceptance criteria and user or business outcome, and keep the roadmap status truthful.

---

name: product-management
description: "Cadrer des problèmes produit, découvrir et prioriser des opportunités, rédiger des PRD, construire des roadmaps et mesurer les résultats. À utiliser quand la demande porte sur le quoi, le pourquoi, le pour qui ou le succès d’un produit."
---

# Product management

Use this skill for product discovery, product strategy, PRDs and specifications, prioritization, roadmaps, product critique, launch, adoption, and product measurement. Do not load it for a well-specified code-only change unless a product decision is still open.

## Start with the product context

Identify the product, its users, lifecycle stage, intended audience, and the decision this work should support. Review the available product vision, strategy, research, requirements, roadmap, customer feedback, analytics, and current implementation. Follow local repository or organization instructions when working in an established project.

Treat implemented behavior as the source of truth for what exists today. Treat marketing copy, navigation labels, empty states, feature requests, and plans as hypotheses or intent until evidence confirms them. When a source is missing, record the gap and use `unknown` or `needs validation` instead of filling it with plausible details.

## Working principles

- Start with a user problem and intended outcome. Understand customer value, usability, technical feasibility, and strategic fit before choosing a solution. Include the relevant legal, privacy, security, accessibility, data integrity, financial, and operational constraints in feasibility.
- Separate **evidence**, **assumption**, **decision**, and **open question**. Never invent interviews, usage analytics, market facts, customer requests, validation, estimates, or stakeholder approval. Label what is known and identify the cheapest useful way to learn what is not.
- Balance user value, business goals, and engineering reality. Explain trade-offs and make the chain from problem to outcome to initiative to delivery task traceable.
- Keep product requirements concise, collaborative, and alive as learning changes the plan. Specify the user and behavior, not unnecessary implementation detail.
- Use frameworks such as JTBD, story mapping, impact mapping, MVP, or RICE only when they help answer the current decision. A score is evidence for discussion, not an automatic priority.
- Fit the artifact to its audience. A team PRD, an internal initiative roadmap, an executive summary, and an external roadmap need different detail and certainty.
- Use methods as decision aids, not mandatory rituals. Choose practices that fit the product, evidence, audience, team, and risk; do not adopt a framework or tool without a clear need.
- Keep the work collaborative. Bring design, engineering, security, operations, and customer-facing perspectives into decisions that affect them. A product manager or agent does not acquire decision authority merely by drafting a document.

## Choose the relevant mode

Read only the supporting guidance needed for the request:

- For opportunity discovery, product vision, positioning, product-market fit, or MVP scope, read [discovery and strategy](references/discovery-and-strategy.md).
- For a product brief, PRD, functional requirements, user flows, or acceptance criteria, read [PRD and requirements](references/prd-and-requirements.md).
- For ranking work, a product roadmap, or a roadmap presentation, read [roadmaps and prioritization](references/roadmaps-and-prioritization.md).
- For product critique, delivery, release, launch, analytics, adoption, lifecycle, or AI features, read [delivery and learning](references/delivery-and-learning.md).
- For an agent-supported product change, a multi-session task, or a handoff from product intent to implementation, read [agent-ready product work](references/agent-ready-product-work.md).
- Use the [product management knowledge map](references/product-management-coverage.md) to check coverage across the product discipline and choose any additional mode needed.

## Product-work sequence

1. **Frame the request.** Identify the product, audience, lifecycle stage, decision owner, desired outcome, and artifact the user needs. Distinguish product direction from project coordination and implementation.
2. **Check the evidence.** Gather repository facts and available customer, market, support, or usage evidence. Record gaps; do not make weak evidence sound certain.
3. **Explore and choose.** Compare problem and solution options against customer value, usability, feasibility, strategic fit, risks, effort, dependencies, and learning value. Recommend a choice with reasons and alternatives.
4. **Define only enough to align.** Write a product brief or PRD with goals, non-goals, scenarios, rules, risks, unresolved decisions, and measurable acceptance criteria. Link deeper research or design rather than duplicating it.
5. **Connect strategy to work.** Put outcome-level initiatives on a product roadmap and link them to requirements and delivery tasks. Record ownership, dependencies, confidence, and status; use dates only when a real constraint or validated commitment justifies them.
6. **Deliver and prepare adoption.** Slice work around a usable outcome. For agent-supported implementation, create the traceable handoff and evidence described in [agent-ready product work](references/agent-ready-product-work.md). Keep acceptance, tests, privacy, security, localization, support, rollout, and rollback appropriate to the change.
7. **Measure and adapt.** Compare outcomes to a stated baseline, combine quantitative signals with user feedback, then continue, adjust, expand, or stop. Update the PRD, roadmap, and implementation docs when evidence changes the decision.

## Human decision gate

When a decision depends on an unvalidated product choice—such as target user, product boundary, MVP scope, regulated or financial rule, sensitive data use, or public promise—do not implement the dependent behavior or describe the choice as approved. Present a small set of options, their evidence and trade-offs, and the decision needed. Continue independent research, documentation, and technical investigation where useful.

## Completion standard

A product artifact is complete when its intended reader can see the user problem, desired outcome, evidence and uncertainty, selected scope, relevant links, and next decision or learning step. An implementation is not successful merely because the planned feature shipped: verify its acceptance criteria and user or business outcome, report the evidence and checks actually observed, and keep the roadmap status truthful.

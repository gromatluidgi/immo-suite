# Product briefs, PRDs, and requirements

## Purpose

A PRD is a concise shared understanding of why work matters, for whom, what behavior and outcomes are in scope, and how the team will learn whether it worked. It is a living entry point to evidence, designs, decisions, and delivery work, not an exhaustive contract that freezes all details before discovery.

Keep product intent, bounded feature requirements, and delivery tracking connected but distinct:

- A **product PRD** establishes an audience, core jobs, product boundaries, domain rules, MVP, and outcomes.
- A **feature specification** makes a substantial, bounded change ready for implementation, following the team's existing template when available.
- A **delivery ticket or task** tracks a concrete piece of work and links back to the product intent and requirements.

## Product PRD structure

Adapt this structure to the decision. Keep unneeded sections short and link detailed sources rather than repeating them.

1. **Summary and decision state** — product, document purpose, stage, actual decision owner if known, and links to roadmap/research. Mark unknown ownership or dates as unknown instead of inventing them.
2. **Problem and context** — target user/account and context, job to be done, current workflow/workaround, pain and consequence, evidence with source and confidence.
3. **Why now and strategic fit** — product vision and objective this supports; market, customer, operational or technical trigger; alternatives, including no-build.
4. **Goals and success measures** — user outcomes, business outcomes where applicable, baseline, target or learning threshold, timeframe, data source, and guardrail metrics. Do not invent a baseline or target.
5. **Users and scenarios** — primary/secondary users, responsibilities, key journeys, trigger, preconditions, normal path, meaningful edge cases, and accessibility needs.
6. **Scope** — MVP/in-scope outcomes, explicit non-goals, deferred ideas, and dependencies. Keep a feature wishlist separate from committed scope.
7. **Requirements and acceptance** — observable behaviors, business rules, permissions, validation, errors, empty/loading/success states, and testable acceptance criteria. Link interaction designs or user flows.
8. **Data and system constraints** — data ownership and boundaries, source of truth, retention and deletion, privacy, integrations, migration/compatibility, audit, performance, reliability, and security considerations as relevant.
9. **Assumptions, risks, and open questions** — evidence needed, likelihood/impact where useful, owner of the next decision when known, and a resolution path. Mark blocking versus safely deferred uncertainty.
10. **Delivery and rollout** — vertical slices, dependencies, release/rollout, support/training, monitoring, rollback or recovery, and post-launch learning. Use dates only when a real constraint or validated commitment exists.
11. **Decision/change log** — what changed, why, evidence that changed it, and links to implementation/feedback.

## Quality bar

A useful PRD lets a designer and engineer explain the same user problem and intended outcome. It:

- leads with the **why** and keeps a clear line from evidence to outcome, requirements, and roadmap initiative;
- separates goals from solutions and separates must-have scope from later opportunities;
- records assumptions and unresolved questions rather than hiding them in confident prose;
- uses acceptance criteria that can be observed and tested without dictating unnecessary implementation;
- is updated when research, design, feasibility, or post-release feedback changes the decision;
- links to source research, designs, data decisions, and delivery tickets so the PRD stays a useful index;
- is reviewed with design and engineering, especially where a domain, security, data, or operational rule is uncertain.

For a user story, a short form can help: “As [user/context], I need [capability/job] so that [outcome].” Add acceptance criteria and examples; the sentence alone is not a full requirement.

## Anti-patterns to catch

- Writing a large detailed specification before checking whether the problem is real.
- Treating unanimous sign-off as proof of correctness or preventing the team from updating requirements.
- Letting the PM or agent write requirements in isolation from design and engineering.
- Confusing stakeholder requests, navigation labels, solution ideas, and validated user needs.
- Describing completion as “feature shipped” without adoption, outcome, and guardrail checks.
- Leaving non-goals, permissions, data ownership, failure behavior, or unresolved decisions implicit.
- Expanding MVP scope until it no longer tests a specific learning goal.

If the team has enough understanding to begin a slice but not every detail of later slices, keep later requirements intentionally high-level. Revisit them as evidence arrives.

# Agent-ready product work

Use this guidance when an agent will implement a product decision, work across several sessions, or hand work to another person or agent. It translates product intent into a bounded, inspectable task; it does not replace repository engineering rules, security review, or human product decisions.

## Prepare a compact context packet

Start from the current product sources of truth and link them instead of copying large documents into the task. Include only the context needed for this decision:

- user problem, target audience, and intended outcome;
- evidence and source, with assumptions and unknowns clearly marked;
- approved decisions, decision owner, and unresolved questions;
- in-scope behavior and explicit non-goals;
- domain, accessibility, privacy, security, data, and operational constraints that affect the work;
- acceptance criteria, expected user-visible result, and relevant PRD, design, code, and roadmap links.

If the goal, user, business rule, or acceptance is materially unclear, do discovery or present the blocking decision first. Do not turn an unresolved product question into a guess embedded in implementation.

## Slice work and preserve state

Break an initiative into the smallest independent slices that each produce a meaningful user outcome or reduce a named risk. For every delegated slice, state its objective, boundaries, dependencies, completion evidence, and which product decisions remain fixed. Avoid parallel tasks that edit the same surface or depend on an interface that has not been agreed.

For work that spans sessions, maintain a concise durable progress note in the project's chosen location. Record completed slices, decisions and their sources, changed scope, actual checks and results, blockers, and the next bounded action. Start a new session by checking that note against the current repository and product sources; code and canonical project artifacts outrank stale summaries. Leave the work in a clean, understandable state so another contributor can continue without reconstructing chat history.

## Verify against the product intent

Map every acceptance criterion to an appropriate check and retain evidence of the result. Depending on the change, this may include a unit or integration check, a user-flow run, a screenshot, a data observation, or a review by the accountable product owner. Report the exact checks performed and their outcome; distinguish a passing build from evidence that the user outcome is met.

Do not treat tests authored by the implementing agent as the only oracle for correctness. Where risk warrants it, use an independent expected result, existing reference behavior, fixtures, property-based or mutation checks, end-to-end observation, or a reviewer who compares the result directly with the accepted requirements. A reviewer or checklist can miss issues or add false positives; resolve findings by tracing them to evidence and acceptance criteria, not by accepting every suggestion.

The agent must not change accepted requirements, remove failing checks, weaken an evaluation, or mark an outcome as achieved to make a task pass. If a criterion proves wrong or infeasible, record the evidence and ask the decision owner to revise it. Never claim a test, user result, or review occurred when it did not.

## Keep autonomy and review proportional

Agents may make reversible implementation choices inside an accepted scope. Keep a human decision gate for unvalidated user or market choices, pricing or regulated rules, material data use, cross-product commitments, and external promises. Independent research and implementation preparation can continue while those decisions are open, but dependent behavior must wait.

Delegate only work that can proceed independently and has a clear output contract. A fresh, read-only review against the PRD can be useful; duplicating the same review across agents is not evidence of correctness. Consider the cost, duplicated context, and merge risk before parallelizing. Keep an accountable human responsible for product outcomes and high-impact decisions.

## Learn from agent failures

After repeated drift, unsupported claims, invalid tests, or stalled work, do not respond only by repeating or emphasizing the prompt. Identify what was missing: product context, a source link, a deterministic tool, a fixture, an isolated environment, a clear permission boundary, or an enforceable check. Improve the relevant artifact or workflow once, then verify that the same failure mode is harder to repeat.

# Product delivery, launch, measurement, and lifecycle

## Connect discovery to delivery

Keep the product team close to users and evidence while delivery is underway. Use a story map or journey when it reveals missing steps or dependencies, then split a validated outcome into the smallest coherent vertical slices. A slice should let a user complete a meaningful job and produce evidence, not merely complete one technical layer.

For each slice:

- link to the PRD, user scenario, and expected outcome;
- define behavior and acceptance criteria, including permissions, failure cases, empty/loading states, and recovery;
- surface technical and product dependencies early and keep later work less detailed when it is still uncertain;
- involve engineering, design, QA, operations, and security at the point their input changes the decision;
- verify the behavior at the relevant layers, including authorization, data boundaries, financial correctness, localization, accessibility, and migration safety where applicable.

## Product critique

Review a proposed design or shipped experience against its intended user and outcome. Check the end-to-end job, hierarchy, clarity, accessibility, responsive behavior, content, validation, empty/error/loading/success states, edge cases, and consistency with product rules. Separate observations from preferences. Tie feedback to user impact and propose a test or correction; do not critique only visual taste or add polish that does not support a user outcome.

## Release and launch readiness

Before a rollout, tailor the checklist to the risk and audience. Confirm:

- acceptance and regression checks pass;
- data/migration compatibility, authorization, privacy, security, accessibility, and localization have been reviewed;
- support, user-facing documentation, communication, and training are ready where needed;
- instrumentation and guardrails can reveal success and harmful side effects;
- rollout scope, monitoring, incident owner, fallback/rollback, and recovery are understood;
- customer or stakeholder messaging matches what is actually available and does not promise a forecast as a guarantee.

Launch is an adoption and learning step, not the end of product work. Do not create a launch event, feature flag, analytics dependency, or support process unless the product and risk need them.

For a go-to-market or launch plan, identify the audience, value claim, availability and rollout scope, channels, enablement and support needs, owner, timing constraints, and feedback path. Check that the message matches what users can actually do. Separate a launch date required by a real dependency from a forecast, and do not promise roadmap hypotheses as committed capabilities.

## Measure outcomes and learn

Define the learning question before instrumenting. Choose a small set of measures:

- **Outcome metric:** whether the target user job or business result improved.
- **Leading signal:** whether the expected behavior or adoption path is happening.
- **Guardrail:** whether quality, privacy, safety, reliability, fairness, support burden, or another important value regressed.
- **Baseline and window:** what is measured, for whom, over what period, from which source, and how missing or duplicate events are handled.

Combine product analytics with interviews, usability feedback, support themes, and operational data. Quantitative data describes observed behavior but may not explain why; qualitative feedback adds context but does not estimate prevalence by itself. Protect personal and sensitive data, minimize collection, honor consent/policy, and avoid logging private content.

Use NPS only when recommendation intent is a relevant question and the survey method is responsible; it is not a substitute for task success, usability, adoption, retention, support, or business outcomes. Avoid vanity metrics and using activity volume as proof of value. After release, compare with the baseline, investigate segments and failure cases, then decide to iterate, expand, reposition, or stop.

## Growth and product-led growth

Start growth work with a user value exchange: a product experience should help users reach value, return to it, or share it because it solves a real problem. Map the journey or loop, identify the largest evidence-backed constraint, and improve one meaningful step at a time. Track activation, conversion, retention, or referral only when the measure matches the product and decision; pair it with quality, trust, and user-harm guardrails. Treat acquisition tactics and viral mechanics as hypotheses, and avoid optimizing a funnel step that worsens the complete user outcome.

## Product lifecycle, portfolio, and operations

Maintain a coherent source of truth as products move from discovery and validation through build, launch, growth, maintenance, and possible retirement. Keep ownership, dependencies, decisions, roadmap status, release notes, data lifecycle, and customer impact traceable. At portfolio level, compare investment and risk across products without flattening their distinct users and outcomes. Remove outdated features or documentation only after checking callers, data, integrations, migrations, and support obligations.

For remote or cross-functional work, make decisions and rationale discoverable in links and concise written updates. State who needs to decide, by when if there is a real date, and what changed. Do not rely on meetings or chat history as the sole source of truth.

## AI product work

Use AI only when it improves a specific user outcome over a simpler approach. For AI-assisted capabilities, define intended use, unacceptable output, evaluation data and method, uncertainty communication, human override, fallback, monitoring, privacy/security boundaries, and a way to report problems. Do not claim reliability from a demo or allow generated output to trigger sensitive financial, access, or irreversible actions without explicit product and security decisions.

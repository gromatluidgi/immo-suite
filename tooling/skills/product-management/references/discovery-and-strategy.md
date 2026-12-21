# Discovery and product strategy

## The job of product management

Product management owns the product's **what and why**: identify meaningful user problems, choose outcomes and product direction, and align a team around the choices. Project or delivery management coordinates how work is executed and when. These responsibilities collaborate but are not interchangeable. In a small team one person may perform both; do not assume roles or authority that the user has not assigned.

The role balances three perspectives:

- **Customer and UX:** who is trying to do what, in which context, and what friction or unmet need exists?
- **Business and strategy:** why should this product solve it, how does it support durable goals, and what makes the approach relevant or differentiated?
- **Technology and operations:** can the team deliver and operate it safely, with the available architecture, data, capacity, and constraints?

## Discovery loop

Discovery is continuous and connected to delivery. Do not treat it as a one-time phase that ends at PRD approval. For each important opportunity:

1. State the problem without smuggling in the proposed feature.
2. Name the user or account segment, job, trigger, current workaround, and consequence.
3. Link evidence and its provenance: interviews, observed behavior, support cases, analytics, market research, prototype feedback, or technical investigation. Separate direct evidence from interpretation.
4. List assumptions and the risks if each is false. Identify the cheapest ethical test that can reduce the most consequential uncertainty.
5. Explore more than one solution, including a process change or no change when relevant.
6. Assess whether each candidate is valuable to customers, usable, feasible to build and operate, and strategically supported. Include relevant security, privacy, accessibility, regulatory, data, and financial constraints.
7. Record what was learned and whether the opportunity should proceed, change, wait, or stop.

Use a research method that fits the question. Interviews explain motivations and context; behavior data shows what people do; surveys estimate reported patterns across a defined sample; prototypes test comprehension and interaction; engineering spikes answer feasibility questions. One method rarely proves every dimension. Never claim statistical confidence from a small convenience sample.

## Problem framing

Useful frames describe a user and a job/outcome, not a feature request as fact. For example:

> When [context], [user] needs to [job/outcome], because [evidence-backed consequence]. Today they [current behavior/workaround].

Use a JTBD frame when switching behavior and desired progress matter. Use a user journey or story map to show sequence, actors, and gaps. Use impact mapping to connect a business objective to actors, behavior changes, and solution candidates. These are lenses for reasoning; choose one or combine them only when it clarifies a real decision.

## Vision, strategy, and differentiation

- **Vision** describes the enduring change the product should create for a defined audience.
- **Strategy** makes choices about which audience and problems to pursue, how the product can create differentiated value, and what capabilities or constraints matter.
- **Goals and measures** turn strategy into observable outcomes over a stated horizon.
- **Initiatives** describe the meaningful changes that might produce those outcomes.
- **Features and tasks** are delivery-level solutions and work items; they do not substitute for strategy.

For each strategic choice, record what is in and out, the evidence, the trade-off, and the condition that would cause reconsideration. Check whether a claimed differentiator is valuable to the target audience and defensible in the product context; do not treat a competitor feature list as market validation.

## Positioning and business model

When positioning or market choice is part of the decision, make the comparison concrete:

- **Audience and context:** which customer or user segment is in scope, and what situation makes the problem important?
- **Alternatives:** what do people use now, including manual work, adjacent products, or doing nothing?
- **Value proposition:** what meaningful progress does the product help the audience make, and what evidence supports that claim?
- **Differentiation:** why might this approach be a better fit for that audience than the alternatives, and what evidence could disprove the claim?

Treat market size, willingness to pay, pricing, packaging, and channel assumptions as hypotheses unless supported by evidence. Include them when they materially affect product direction; identify the business owner and the research or experiment needed to resolve them. Do not infer product-market fit from a feature launch, a small convenience sample, or positive comments alone.

## MVP and experiments

An MVP is a small, usable version that solves a core problem well enough to learn from real use. It is not a low-quality mock, a disconnected pile of minimum features, or permission to skip security and accessibility. State the hypothesis and learning goal, select the smallest real workflow that tests them, decide who can safely use it, and define the signal that would change the next decision.

Keep prototypes, proofs of concept, and MVPs distinct:

- A proof of concept tests technical feasibility.
- A prototype tests a proposed experience or understanding.
- An MVP lets a real user attempt a valuable job and supplies evidence for the product decision.

For an experiment, write down the hypothesis, target segment, intervention, comparison or baseline, observation window, success and guardrail signals, and decision that follows. Choose a method that can actually distinguish the hypothesis from a plausible alternative. Do not scale an experiment whose instrumentation, sample, or exposure makes the result uninterpretable.

## Opportunity decision record

When recommending an opportunity, provide:

- problem and target user;
- evidence, source, confidence, and gaps;
- expected user outcome and strategic fit;
- options considered, including defer/no-build where reasonable;
- feasibility, operational, security, privacy, and dependency risks;
- proposed experiment or scope;
- decision owner and unresolved question.

Do not make up personas, market size, competitor claims, customer quotes, usage, confidence percentages, or business outcomes. Use `unknown`, `hypothesis`, or `needs validation` when appropriate.

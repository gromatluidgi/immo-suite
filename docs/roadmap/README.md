# Roadmap Kanban

Open [`index.html`](index.html) directly in a browser to follow the roadmap. It is self-contained and works offline; search, filters, counts, and progressive card loading run in the browser without a service.

## Source of truth

Edit [`tasks.json`](tasks.json). `index.html` is a generated, committed view so it can be opened as a local file or served with the docs. Do not edit the generated HTML by hand.

```sh
pnpm roadmap:build
pnpm roadmap:check
```

CI runs `pnpm roadmap:check` and fails when the HTML view is out of sync with the JSON source.

## Task fields

Each task has a stable, unique `id`, a concise `title`, a `summary`, `product`, `area`, `status`, `priority`, `updatedAt`, `tags`, `acceptance`, `references`, and `dependsOn` list.

- Statuses: `inbox` (needs clarification), `backlog` (accepted but not ready), `ready` (can start), `in_progress` (actively worked), `blocked` (blocked by a named unresolved dependency), `done` (acceptance criteria met).
- Products: `platform`, `shared`, `bailory`, `syndory`, or `renovory`.
- Priorities: `unset`, `p0`, `p1`, `p2`, or `p3`. Keep priority `unset` until a human or accepted roadmap decision sets it.
- Dates use `YYYY-MM-DD` in Europe/Paris. Update a task's `updatedAt` when its title, scope, status, priority, dependencies, or acceptance changes, and update the board-level `updatedAt` whenever any task changes.
- Use durable lowercase kebab-case IDs. Never recycle an ID after deleting or completing a task.
- Add links to the relevant feature spec, architecture guide, ADR, issue, or pull request. Keep links local when their target is documented in this repository.
- Do not invent owners, deadlines, estimates, or priority. Add them only after a decision establishes them.

## Status workflow

`inbox → backlog → ready → in_progress → done`

Move work to `blocked` only when a specific dependency prevents progress. Add that dependency to `dependsOn` and describe what unblocks the task. Move a task to `done` only after its acceptance criteria are met; link the resulting code, PR, or documentation where possible. If scope grows, split it into smaller tasks and record prerequisite relationships with `dependsOn`.

## Updating the board with Codex

1. Read the root `AGENTS.md` and relevant docs before creating work.
2. Search `tasks.json` for an existing task before adding a duplicate.
3. Add or update the JSON task and acceptance criteria; keep unknown priorities unset.
4. Run `pnpm roadmap:build`, then `pnpm roadmap:check`.
5. Link the roadmap task from the relevant PR or feature spec and commit the JSON and generated HTML together.

The board starts with completed foundation work and the next known PRD tasks. It is a planning view, not a substitute for detailed product specifications or issue-level implementation notes.

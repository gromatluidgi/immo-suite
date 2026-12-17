# Design system

`@immo/ui` owns the shared shell, semantic CSS tokens, reusable page/empty states, theme provider, and account/workspace controls. Tailwind CSS 4 scans app code and shared UI source. Brand tokens are selected with centralized product IDs: blue for Bailory, emerald for Syndory, amber for Renovory.

Light, dark, and system themes use next-themes. Keyboard focus, native form controls, mobile sidebar, and reduced-motion preferences are included. shadcn/ui-compatible project configuration is present; only primitives used by the initial shell are implemented. New controls should prefer accessible Radix/shadcn primitives when a real feature requires them.

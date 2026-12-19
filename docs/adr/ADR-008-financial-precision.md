# ADR-008: Financial precision conventions

- Status: Accepted
- Date: 2026-12-17

## Decision

Use integer minor units for fixed precision, PostgreSQL numeric/Decimal.js where more precision is needed, and named rounding. Formatting is presentation only; never feed formatted values back into calculations.

## Consequences

- Financial domain values use integer minor units or decimal arithmetic; JavaScript binary floats are not a persisted source of truth.
- Each calculation states its rounding mode and precision rather than inheriting an implicit display default.
- Currency formatting happens at the presentation boundary and must not feed back into calculations.
- Tests must cover representative rounding and safe-range boundaries for financial helpers.

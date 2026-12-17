# ADR-008: Financial precision conventions

- Status: Accepted
- Date: 2026-12-17

## Decision

Use integer minor units for fixed precision, PostgreSQL numeric/Decimal.js where more precision is needed, and named rounding. Formatting is presentation only; never feed formatted values back into calculations.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.

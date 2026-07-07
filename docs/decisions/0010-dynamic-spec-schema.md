# 0010 Dynamic Spec Schema With Fixed Default Fields

Date: 2026-07-07

## Status

Accepted

## Context

`SPEC.md` defines a dynamic `spec_schema` jsonb per product type
(SUPER_ADMIN defines fields; new types need no code — US-2.2 and the
extensibility NFR). The design handoff instead shows a fixed 5-field spec
table (size, material, gsm, lamination, minimum order) in both the public
detail page and the admin form. The human resolved the conflict at intake on
2026-07-07.

## Decision

Keep the dynamic `spec_schema` model from the spec. The 5 handoff fields
become the default schema seeded on the initial product types, so the shipped
UI matches the mockup exactly while the admin form and public spec table are
rendered from the schema, not hardcoded.

## Alternatives Considered

1. Fixed 5 fields for all products. Rejected: breaks US-2.2 and the
   extensibility NFR; adding a product type with different specs would need
   code changes.

## Consequences

Positive:

- US-2.2 and the extensibility NFR survive; new product types are data, not
  code.
- The mockup remains accurate because the default schema reproduces it.

Tradeoffs:

- Spec form generation and the public table renderer must be schema-driven
  from day one (slightly more upfront work than hardcoding 5 inputs).
- Schema edits on a type with existing products need a defined behavior
  (missing values render as empty; removing a field hides stored values).

## Follow-Up

- Seed the 5-field default schema in the initial `product_types` migration.
- E04 story covers the schema-driven form and table renderer.

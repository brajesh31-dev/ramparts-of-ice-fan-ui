# Snowflake Maker: actual DOM state and data contract

[Implementation](../snowflake-maker.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#count` | input; type=range; min=4; max=10; value=6 | input: decorative branch count |
| `#length` | input; type=range; min=50; max=110; value=90 | input: abstract geometry scale |
| `#color` | select; no declared attributes | input: fixed palette choice |
| `#save` | button; no declared attributes | click: existing SVG request only |

- `#color`: Blue (`#668fbc`), Lavender (`#a391c6`), Peach (`#c88992`)

## Declared outputs

- `#summary` (span)
- `#flake` (svg)
- `#branches` (g)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native branch count4–10, length50–110 and palette. Draw reconstructs count decorative SVG groups, each three line elements and fixed center rotation around toy viewBox. Length is abstract local coordinate scale, not actual crystal size, physical snowflake or science. Summary counts groups not lines. Existing explicit SVG serialization local only, no new artwork/export performed.

## Edge behavior

Three line elements per branch; group transforms evenly spaced decorative angles. Length and palette do not alter count. The original host SVG export would serialize current vector with existing geometry, not actual snow, artifact created, photo or material instructions. No export in fixture.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.

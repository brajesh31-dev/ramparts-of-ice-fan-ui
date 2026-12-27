# Snowflake Maker: native DOM API

[Source](index.html) · [Runtime](snowflake-maker.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#count` | input; type=range; min=4; max=10; value=6 | input: decorative branch count |
| `#length` | input; type=range; min=50; max=110; value=90 | input: abstract geometry scale |
| `#color` | select; no declared attributes | input: fixed palette choice |
| `#save` | button; no declared attributes | click: existing SVG request only |

- `#color`: Blue (`#668fbc`), Lavender (`#a391c6`), Peach (`#c88992`)

Declared output nodes:

- `#summary` (span)
- `#flake` (svg)
- `#branches` (g)
- `#status` (p) role=status

Native branch count4–10, length50–110 and palette. Draw reconstructs count decorative SVG groups, each three line elements and fixed center rotation around toy viewBox. Length is abstract local coordinate scale, not actual crystal size, physical snowflake or science. Summary counts groups not lines. Existing explicit SVG serialization local only, no new artwork/export performed.

Three line elements per branch; group transforms evenly spaced decorative angles. Length and palette do not alter count. The original host SVG export would serialize current vector with existing geometry, not actual snow, artifact created, photo or material instructions. No export in fixture.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.

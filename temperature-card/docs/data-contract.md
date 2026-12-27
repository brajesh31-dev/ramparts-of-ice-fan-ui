# Temperature Card: actual DOM state and data contract

[Implementation](../temperature-card.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#value` | input; type=range; min=-20; max=40; value=0 | input: fictional numeric slider |
| `#unit` | select; no declared attributes | change: reinterpret existing slider number |
| `#switch` | button; no declared attributes | click: convert numerical representation preserving pair |

- `#unit`: Celsius (`C`), Fahrenheit (`F`)

## Declared outputs

- `#summary` (span)
- `#thermometer` (svg)
- `#fill` (rect)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native slider and selected C/F unit drive a fictional arithmetic display, one-decimal formatting and decorative SVG fill normalized to a fixed model range. Switch converts current numeric value and updates native bounds to preserve represented value. Changing unit select alone updates bounds and reinterprets existing number rather than converts. Default0 Celsius shows0.0°C · 32.0°F. No actual sensor, health, medical, weather, safety, calibration or science guidance.

## Edge behavior

Native range boundaries differ by selected unit; Switch uses exact calculation and sets step any before value. Direct select can clamp an old number as bounds change; read actual field not prior value. Text one-decimal rounded; fill visual clamps model proportion. No health guidance, weather forecast, temperature calibration or download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.

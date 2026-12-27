# Temperature Card: native DOM API

[Source](index.html) · [Runtime](temperature-card.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#value` | input; type=range; min=-20; max=40; value=0 | input: fictional numeric slider |
| `#unit` | select; no declared attributes | change: reinterpret existing slider number |
| `#switch` | button; no declared attributes | click: convert numerical representation preserving pair |

- `#unit`: Celsius (`C`), Fahrenheit (`F`)

Declared output nodes:

- `#summary` (span)
- `#thermometer` (svg)
- `#fill` (rect)
- `#result` (p)
- `#status` (p) role=status

Native slider and selected C/F unit drive a fictional arithmetic display, one-decimal formatting and decorative SVG fill normalized to a fixed model range. Switch converts current numeric value and updates native bounds to preserve represented value. Changing unit select alone updates bounds and reinterprets existing number rather than converts. Default0 Celsius shows0.0°C · 32.0°F. No actual sensor, health, medical, weather, safety, calibration or science guidance.

Native range boundaries differ by selected unit; Switch uses exact calculation and sets step any before value. Direct select can clamp an old number as bounds change; read actual field not prior value. Text one-decimal rounded; fill visual clamps model proportion. No health guidance, weather forecast, temperature calibration or download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.

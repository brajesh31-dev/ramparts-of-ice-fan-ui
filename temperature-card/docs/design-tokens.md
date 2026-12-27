# Temperature Card: visual system and customization

[Stylesheet](../temperature-card.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing decorative thermometer SVG with inline fill y/height changes, limited220px; result shows both toy numeric representations. Do not infer actual measured conditions or safe thresholds from image. Preserve heading ILLUSTRATIVE CONVERSION.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native slider and selected C/F unit drive a fictional arithmetic display, one-decimal formatting and decorative SVG fill normalized to a fixed model range. Switch converts current numeric value and updates native bounds to preserve represented value. Changing unit select alone updates bounds and reinterprets existing number rather than converts. Default0 Celsius shows0.0°C · 32.0°F. No actual sensor, health, medical, weather, safety, calibration or science guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

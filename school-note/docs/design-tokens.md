# School Note: visual system and customization

[Stylesheet](../school-note.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original note double border, pale background and pre-wrapped body. Inline selected size and alignment; preserve text wrap and focus. Review actual contrasts/zoom, not accessibility certification.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native title/body raw text mirrored. Body fontSize CSS px and note textAlign; summary body.length UTF-16 code units not words or graphemes. Existing Save calls draw and requests plain text title newline body, without styling or raster. Local preview only, not actual notice, reminder sending, school contact or calendar.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

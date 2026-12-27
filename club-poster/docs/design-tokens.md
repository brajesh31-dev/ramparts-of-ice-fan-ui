# Club Poster: visual system and customization

[Stylesheet](../club-poster.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original 300×240 viewBox, decorative background fill and aligned text, border. Anchor values start/middle/end control text position. Preserve contrast and check overflow; no actual paper production or event delivery.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four native fields write title and native date to literal SVG text, fill color to background and text anchor/position shared by title/date. Center x150, Left start x24, Right end x276. Summary constant CLUB POSTER even blank title/date. Existing explicit Save serializes current original host SVG, no actual print, publication, invitation, booking or event.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

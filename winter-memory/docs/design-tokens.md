# Winter Memory: visual system and customization

[Stylesheet](../winter-memory.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square buttons, data-visible styling distinct when revealed. Preserve native disabled state, text label and result; no actual visual/audio effects generated here.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed eight token labels with four matching pairs. Click hidden enabled card reveals, checks pair when second open; attempts increments per pair. Matching adds indices to Set and clears temporary open list. Mismatch holds two open and disables all cards until Hide mismatch; Hide disabled unless open exactly2. Reset same deck and clears attempts. No randomization, personal memory evaluation or actual record.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

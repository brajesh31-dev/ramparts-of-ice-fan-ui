# Snow Pattern Grid: visual system and customization

[Stylesheet](../snow-pattern-grid.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Five-column grid including top/left clue labels; square tile buttons and data-fill background. Preserve readable clue/current counts and actual symbols; avoid color-only state. No new media.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private 4×4 binary tile array, target row totals2,1,2,1 and columns2,1,1,2. Click records previous array then toggles. Draw computes row/column sums and exact all-match verdict (not unique hidden picture); summary filled count. Undo restores snapshot, Clear empties and deletes history. Fictional local number puzzle only.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

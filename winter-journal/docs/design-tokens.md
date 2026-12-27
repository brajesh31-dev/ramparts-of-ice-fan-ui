# Winter Journal: visual system and customization

[Stylesheet](../winter-journal.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper-lined cards with current date/title/body, pre-wrap, named edit/remove controls. Preserve actual mode label and focus behavior, not relying on decorative journal art. No personal data or external services.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Local entries start empty; stable increasing ID, native date, trimmed title/body, sorted display/export by date then ID. Edit sets editing ID and loads existing fields into controls, changes Add label to Save edit. Valid Save edit mutates existing object, clears editing flag, otherwise appends new ID. Remove pushes object history, clears editing if same ID. Undo re-adds latest removed record only, not edits/additions. No actual diary, personal records or sharing.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

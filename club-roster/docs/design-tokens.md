# Club Roster: visual system and customization

[Stylesheet](../club-roster.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original cards display alias and role with decorative alternating border colors. Existing source preset held, no new character art or names. Keep text and dynamic remove controls accessible independent of border, no actual member tracking.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private local list initialized with one fictional named preset; each Add trims alias, rejects empty or case-insensitive duplicate, appends name/role. Remove pushes full entry to history and deletes by identity. Undo checks removed alias against current entries; duplicate replacement blocks restoration without popping history. Successful restoration appends rather than original position. Exact original runtime embeds franchise character label; held from strict package. No actual people, club membership, account, access control or event contact.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

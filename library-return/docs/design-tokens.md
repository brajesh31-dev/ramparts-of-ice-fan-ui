# Library Return: visual system and customization

[Stylesheet](../library-return.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative dashed receipt with monospace date output. Preserve ISO text and model day label, not proof of real due date. No actual booking, financial or legal consequence.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native date, chosen model duration7/14/21 and renewal checkbox. When nonempty constructs local fictional UTC date arithmetic and adds integer days plus7 renewal if checked, outputs ISO due. Missing date sets error and returns null without updating old result; later valid render does not clear error. Existing local JSON save only if valid, no actual loan, calendar, official return date or notification.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

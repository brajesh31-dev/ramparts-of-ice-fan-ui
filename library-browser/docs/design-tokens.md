# Library Browser: visual system and customization

[Stylesheet](../library-browser.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Rows styled as book-like blue spine gradient and left-aligned labels. Preserve button text and clear search/filters, details readable without illustration. No actual inventory.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Five fixed fictional title records with category/page count. Search literal lowercased substring of title only, shelf exact filter or All, copy sorted by title localeCompare or ascending page count. Clicking a visible title writes detail; subsequent search/filter/sort redraw buttons without clearing prior detail. Clear resets fields and detail prompt. No external library lookup, real book data or account.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.

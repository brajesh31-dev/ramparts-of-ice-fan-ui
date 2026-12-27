# Flashcard Review: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Four fixed educational word cards, Reveal enables Understood/Review later. Understood shifts first into reviewed list; Review later rotates queue to end, no increment. Both hide answer. All reviewed disables reveals/actions; Restart returns original order. Benign vocabulary only, no practical lab instructions.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#reveal` | `HTMLButtonElement` |  |
| `#known` | `HTMLButtonElement` |  |
| `#again` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#index` | `HTMLElement` |  |
| `#term` | `HTMLHeadingElement` |  |
| `#answer` | `HTMLParagraphElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](flashcard-review.js)

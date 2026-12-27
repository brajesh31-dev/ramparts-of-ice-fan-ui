# Icebreaker Deck: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

One initial fictional card with hidden answer; Add requires trimmed nonempty prompt/response, unique monotonic ID, duplicates allowed. Reveal toggle state, Earlier swaps with prior except disabled first; Remove exact card, IDs not reused. Local Export maps prompt/response only, not order metadata/open/ID; fixture never downloads. No actual communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prompt` | `HTMLInputElement` | maxlength=90 |
| `#answer` | `HTMLInputElement` | maxlength=100 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#deck` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#deck` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](icebreaker-deck.js)

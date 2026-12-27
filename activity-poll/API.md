# Activity Poll: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Fixed three choices and initial two model votes; Add appends chosen value, duplicates allowed, Undo pops latest incl initial votes, Reset restores two. Tally shows leading category or tie among equal max; if none No votes. No actual poll, identity, fairness, election or voting service.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#choice` | `HTMLSelectElement` |  |
| `#vote` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tally` | `HTMLDivElement` |  |
| `#winner` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](activity-poll.js)

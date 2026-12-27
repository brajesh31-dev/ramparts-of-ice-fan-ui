# Study Segments: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Fixed subject done/max pairs, complete one block of selected subject if below cap, accepted change snapshots data. Rejected full subject no history; Undo restores previous; Reset initial pairs/clears history. Percent rounded from global done/max. No actual curriculum or schedule.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#subject` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#subjects` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](study-segments.js)

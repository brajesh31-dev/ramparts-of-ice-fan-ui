# Deadline Days: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Native two dates parsed UTC midnight difference. Positive remaining, negative overdue, equal Same day. Blank either sets Choose both dates before updating from/to/summary, previous date labels can remain. Swap exchanges raw dates. Fictional date arithmetic, not an actual deadline or reminder.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date |
| `#end` | `HTMLInputElement` | type=date |
| `#swap` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#from` | `HTMLElement` |  |
| `#to` | `HTMLElement` |  |
| `#difference` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](deadline-days.js)

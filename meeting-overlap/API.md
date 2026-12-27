# Meeting Overlap: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Fixed three fictional time intervals. Start/duration computes strict overlap lo<hi for each interval and prints matching subset with exact shared range, count of overlapping intervals not minutes. Blank start returns unchanged, so prior results may stale. Touching endpoints not conflict. No actual calendars, coordination or scheduling.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=time |
| `#duration` | `HTMLInputElement` | type=range, min=15, max=120 |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](meeting-overlap.js)

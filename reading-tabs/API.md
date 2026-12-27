# Reading Tabs: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Current page1–100 and chosen color. Save sets one position per color, overwrites same-color position without increasing count. Jump disabled until selected tab saved; Jump changes current page only. Export local JSON color/page map (not exercised). No book data syncing or actual records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#page` | `HTMLInputElement` | type=range, min=1, max=100 |
| `#tab` | `HTMLSelectElement` |  |
| `#mark` | `HTMLButtonElement` |  |
| `#jump` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tabs` | `HTMLDivElement` |  |
| `#page-label` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](reading-tabs.js)

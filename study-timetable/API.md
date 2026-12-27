# Study Timetable: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Five days times two named periods; reserve chosen slot with selected subject, existing slot rejected and not overwritten. Clicking occupied generated button deletes mapped slot; open buttons disabled. Summary map size/10. Previous error status can remain after successful redraw; no actual scheduling or reservations.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#day` | `HTMLSelectElement` |  |
| `#period` | `HTMLSelectElement` |  |
| `#subject` | `HTMLSelectElement` |  |
| `#reserve` | `HTMLButtonElement` |  |
| `#week` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#week` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](study-timetable.js)

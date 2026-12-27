# Team Roles: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Four fixed fictional roles map to fixed franchise sample names. Assignment same role/person no-op; person may hold at most two roles; changing one role frees previous assignment, does not remove other roles. Accepted assignment snapshots whole map; Undo restores prior. Rejection leaves state/history unchanged. Held source-only due named runtime, no actual student allocation or role communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#role` | `HTMLSelectElement` |  |
| `#person` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#roles` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](team-roles.js)

# Assignment Checklist: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Initial three tasks with one complete; Add trimmed nonempty name appends incomplete, duplicates allowed, input retained. Unfinished-only hides complete entries but summary/progress count all. Clear completion resets flags, keeps entries/filter. Explicit local JSON export handler exists, fixture never invokes. No real school records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=45 |
| `#add` | `HTMLButtonElement` |  |
| `#incomplete` | `HTMLInputElement` | type=checkbox |
| `#clear` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#tasks` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tasks` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](assignment-checklist.js)

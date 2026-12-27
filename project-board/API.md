# Project Board: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Four fixed fictional tasks in Planned/Working/Finished. Clicking non-finished advances one stage and snapshots all tasks; Finished buttons disabled; Undo restores prior snapshot. Restore resets initial task stages and clears history. No real project assignment or workflow service.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](project-board.js)

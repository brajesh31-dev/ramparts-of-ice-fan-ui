# Study Timer: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Sample durations30/60/120 seconds; monotonic deadline while running, Pause stores remaining, reset restarts chosen duration without actual scheduling. Periodic visual tick 50ms continues even paused, readout rounds one decimal. Start and duration disabled while running, Pause disabled idle; zero COMPLETE. Visual only with no audio/notification. New fixture tests deterministic duration/reset, not wall-time timing.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duration` | `HTMLSelectElement` |  |
| `#start` | `HTMLButtonElement` |  |
| `#pause` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ring` | `SVGCircleElement` |  |
| `#readout` | `SVGTextElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](study-timer.js)

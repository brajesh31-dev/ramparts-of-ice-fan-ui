# State and data: Study Timer

Sample durations30/60/120 seconds; monotonic deadline while running, Pause stores remaining, reset restarts chosen duration without actual scheduling. Periodic visual tick 50ms continues even paused, readout rounds one decimal. Start and duration disabled while running, Pause disabled idle; zero COMPLETE. Visual only with no audio/notification. New fixture tests deterministic duration/reset, not wall-time timing.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ring` | `SVGCircleElement` |  |
| `#readout` | `SVGTextElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual school records, account, storage, external communication or network. Shared download helper is not proof of wired export; only explicit available Download produces local file. Reload resets local state. [Exact contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)

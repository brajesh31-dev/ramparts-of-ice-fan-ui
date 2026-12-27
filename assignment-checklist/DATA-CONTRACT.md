# State and data: Assignment Checklist

Initial three tasks with one complete; Add trimmed nonempty name appends incomplete, duplicates allowed, input retained. Unfinished-only hides complete entries but summary/progress count all. Clear completion resets flags, keeps entries/filter. Explicit local JSON export handler exists, fixture never invokes. No real school records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tasks` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual school records, account, storage, external communication or network. Shared download helper is not proof of wired export; only explicit available Download produces local file. Reload resets local state. [Exact contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)

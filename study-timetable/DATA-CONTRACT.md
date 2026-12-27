# State and data: Study Timetable

Five days times two named periods; reserve chosen slot with selected subject, existing slot rejected and not overwritten. Clicking occupied generated button deletes mapped slot; open buttons disabled. Summary map size/10. Previous error status can remain after successful redraw; no actual scheduling or reservations.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#week` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State ephemeral source closure/input/DOM only. No actual school records, account, storage, external communication or network. Shared download helper is not proof of wired export; only explicit available Download produces local file. Reload resets local state. [Exact contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)

# State and data: Meeting Overlap

Fixed three fictional time intervals. Start/duration computes strict overlap lo<hi for each interval and prints matching subset with exact shared range, count of overlapping intervals not minutes. Blank start returns unchanged, so prior results may stale. Touching endpoints not conflict. No actual calendars, coordination or scheduling.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual school records, account, storage, external communication or network. Shared download helper is not proof of wired export; only explicit available Download produces local file. Reload resets local state. [Exact contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)

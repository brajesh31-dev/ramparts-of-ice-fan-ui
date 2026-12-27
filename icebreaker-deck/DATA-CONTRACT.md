# State and data: Icebreaker Deck

One initial fictional card with hidden answer; Add requires trimmed nonempty prompt/response, unique monotonic ID, duplicates allowed. Reveal toggle state, Earlier swaps with prior except disabled first; Remove exact card, IDs not reused. Local Export maps prompt/response only, not order metadata/open/ID; fixture never downloads. No actual communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#deck` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual school records, account, storage, external communication or network. Shared download helper is not proof of wired export; only explicit available Download produces local file. Reload resets local state. [Exact contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)

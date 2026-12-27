# State and data: Flashcard Review

Four fixed educational word cards, Reveal enables Understood/Review later. Understood shifts first into reviewed list; Review later rotates queue to end, no increment. Both hide answer. All reviewed disables reveals/actions; Restart returns original order. Benign vocabulary only, no practical lab instructions.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#index` | `HTMLElement` |  |
| `#term` | `HTMLHeadingElement` |  |
| `#answer` | `HTMLParagraphElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual school records, account, storage, external communication or network. Shared download helper is not proof of wired export; only explicit available Download produces local file. Reload resets local state. [Exact contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)

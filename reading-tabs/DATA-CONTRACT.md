# State and data: Reading Tabs

Current page1–100 and chosen color. Save sets one position per color, overwrites same-color position without increasing count. Jump disabled until selected tab saved; Jump changes current page only. Export local JSON color/page map (not exercised). No book data syncing or actual records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tabs` | `HTMLDivElement` |  |
| `#page-label` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual school records, account, storage, external communication or network. Shared download helper is not proof of wired export; only explicit available Download produces local file. Reload resets local state. [Exact contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)

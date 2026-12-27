# Conversation Cards: native DOM boundary

Existing selectors, native input/change/click handlers and observable output form source interface, not a public class or SDK.

Three categories each three fixed neutral questions, category change resets index but preserves favorite Set; Prev/Next disabled boundaries, Favorite toggles exact prompt. Export local text array exists but not exercised. No actual message, responses or audio; music appears only as topic text in original source, not generated here.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#category` | `HTMLSelectElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |
| `#favorite` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prompt` | `HTMLHeadingElement` |  |
| `#position` | `HTMLElement` |  |
| `#favorites` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can reconstruct children, so cached references may stale. Programmatic assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](conversation-cards.js)

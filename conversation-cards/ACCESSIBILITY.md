# Accessibility: Conversation Cards

Native category and prev/next with disabled boundaries, Favorite aria-pressed, text position/count. No personal responses collected.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#category` | `HTMLSelectElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |
| `#favorite` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](conversation-cards.css) · [Testing](TESTING.md)

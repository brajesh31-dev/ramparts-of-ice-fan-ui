# Accessibility: Activity Poll

Native choice/Undo/Reset, readable tally and winner; bar width normalized to leader count not percent of voters.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#choice` | `HTMLSelectElement` |  |
| `#vote` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](activity-poll.css) · [Testing](TESTING.md)

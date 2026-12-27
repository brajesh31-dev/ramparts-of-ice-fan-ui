# Accessibility: Study Timer

Native controls and readable numeric seconds/state separate from ring; disabled controls expose availability.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duration` | `HTMLSelectElement` |  |
| `#start` | `HTMLButtonElement` |  |
| `#pause` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](study-timer.css) · [Testing](TESTING.md)

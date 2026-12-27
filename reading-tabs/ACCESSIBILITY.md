# Accessibility: Reading Tabs

Native slider/color/actions; tab position text includes color/page. Read current page label, not solely geometric position.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#page` | `HTMLInputElement` | type=range, min=1, max=100 |
| `#tab` | `HTMLSelectElement` |  |
| `#mark` | `HTMLButtonElement` |  |
| `#jump` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](reading-tabs.css) · [Testing](TESTING.md)

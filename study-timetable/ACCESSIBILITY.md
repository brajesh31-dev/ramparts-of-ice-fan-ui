# Accessibility: Study Timetable

Native day/period/subject selects; generated named button includes day/period/subject or Open. Redraw may lose focus; click occupied releases only it.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#day` | `HTMLSelectElement` |  |
| `#period` | `HTMLSelectElement` |  |
| `#subject` | `HTMLSelectElement` |  |
| `#reserve` | `HTMLButtonElement` |  |
| `#week` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](study-timetable.css) · [Testing](TESTING.md)

# Accessibility: Team Roles

Native role/person selectors, text counts per card. Fixture uses initial person selection without repeating franchise names, tests cap and Undo.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#role` | `HTMLSelectElement` |  |
| `#person` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](team-roles.css) · [Testing](TESTING.md)

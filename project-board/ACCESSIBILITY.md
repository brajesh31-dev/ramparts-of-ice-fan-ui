# Accessibility: Project Board

Named task buttons in labeled columns, disabled Finished buttons; rebuilding board can lose focus. Summary is count finished, not count moved.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](project-board.css) · [Testing](TESTING.md)

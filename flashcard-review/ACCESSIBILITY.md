# Accessibility: Flashcard Review

Native buttons disabled until answer revealed; text term/status and completion meter, hidden answer attribute.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#reveal` | `HTMLButtonElement` |  |
| `#known` | `HTMLButtonElement` |  |
| `#again` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](flashcard-review.css) · [Testing](TESTING.md)

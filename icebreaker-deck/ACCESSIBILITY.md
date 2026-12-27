# Accessibility: Icebreaker Deck

Generated reveal/hide/earlier/remove buttons name ID, disabled boundary; redraw can lose focus. Text answer hidden until Reveal.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prompt` | `HTMLInputElement` | maxlength=90 |
| `#answer` | `HTMLInputElement` | maxlength=100 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#deck` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](icebreaker-deck.css) · [Testing](TESTING.md)

# Accessibility: Deadline Days

Labelled date controls and text validity/readout; do not rely on old mirrored dates when invalid.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date |
| `#end` | `HTMLInputElement` | type=date |
| `#swap` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status and not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](deadline-days.css) · [Testing](TESTING.md)

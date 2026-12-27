# Study Timer

![Existing authorized source illustration](assets/study-timer.webp)

Use a local model study timer with start, pause and reset, showing remaining time and a real progress ring.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Sample durations30/60/120 seconds; monotonic deadline while running, Pause stores remaining, reset restarts chosen duration without actual scheduling. Periodic visual tick 50ms continues even paused, readout rounds one decimal. Start and duration disabled while running, Pause disabled idle; zero COMPLETE. Visual only with no audio/notification. New fixture tests deterministic duration/reset, not wall-time timing.

SVG ring offset, decimal readout and state text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](study-timer.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duration` | `HTMLSelectElement` |  |
| `#start` | `HTMLButtonElement` |  |
| `#pause` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ring` | `SVGCircleElement` |  |
| `#readout` | `SVGTextElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; actual publication pending, public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ramparts-study-timer@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

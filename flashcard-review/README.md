# Flashcard Review

![Existing authorized source illustration](assets/flashcard-review.webp)

Review fictional vocabulary flashcards, reveal the answer, mark understood or revisit, and show session completion.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed educational word cards, Reveal enables Understood/Review later. Understood shifts first into reviewed list; Review later rotates queue to end, no increment. Both hide answer. All reviewed disables reveals/actions; Restart returns original order. Benign vocabulary only, no practical lab instructions.

Text card and reviewed progress.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](flashcard-review.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#reveal` | `HTMLButtonElement` |  |
| `#known` | `HTMLButtonElement` |  |
| `#again` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#index` | `HTMLElement` |  |
| `#term` | `HTMLHeadingElement` |  |
| `#answer` | `HTMLParagraphElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; actual publication pending, public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ramparts-flashcard-review@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

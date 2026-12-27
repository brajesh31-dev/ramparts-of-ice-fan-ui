# Icebreaker Deck

![Existing authorized source illustration](assets/icebreaker-deck.webp)

Build and reorder a small deck of fictional club conversation starters; hide or reveal answers and export the exact deck.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

One initial fictional card with hidden answer; Add requires trimmed nonempty prompt/response, unique monotonic ID, duplicates allowed. Reveal toggle state, Earlier swaps with prior except disabled first; Remove exact card, IDs not reused. Local Export maps prompt/response only, not order metadata/open/ID; fixture never downloads. No actual communication.

Ordered prompt cards with explicit reveal, reorder/remove actions.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](icebreaker-deck.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prompt` | `HTMLInputElement` | maxlength=90 |
| `#answer` | `HTMLInputElement` | maxlength=100 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#deck` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#deck` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; actual publication pending, public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ramparts-icebreaker-deck@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

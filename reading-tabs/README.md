# Reading Tabs

![Existing authorized source illustration](assets/reading-tabs.webp)

Mark a current reading location in a fictional notebook with three named chapter tabs, jump to saved points and export them.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Current page1–100 and chosen color. Save sets one position per color, overwrites same-color position without increasing count. Jump disabled until selected tab saved; Jump changes current page only. Export local JSON color/page map (not exercised). No book data syncing or actual records.

Colored decorative tab marks and page/count text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](reading-tabs.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#page` | `HTMLInputElement` | type=range, min=1, max=100 |
| `#tab` | `HTMLSelectElement` |  |
| `#mark` | `HTMLButtonElement` |  |
| `#jump` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tabs` | `HTMLDivElement` |  |
| `#page-label` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; actual publication pending, public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ramparts-reading-tabs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

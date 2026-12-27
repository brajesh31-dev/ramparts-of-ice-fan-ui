# Integrating Reading Tabs

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-reading-tabs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](reading-tabs.css) and deferred [classic script](reading-tabs.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#page` | `HTMLInputElement` | type=range, min=1, max=100 |
| `#tab` | `HTMLSelectElement` |  |
| `#mark` | `HTMLButtonElement` |  |
| `#jump` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

Current page1–100 and chosen color. Save sets one position per color, overwrites same-color position without increasing count. Jump disabled until selected tab saved; Jump changes current page only. Export local JSON color/page map (not exercised). No book data syncing or actual records.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

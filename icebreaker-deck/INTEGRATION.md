# Integrating Icebreaker Deck

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-icebreaker-deck@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](icebreaker-deck.css) and deferred [classic script](icebreaker-deck.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prompt` | `HTMLInputElement` | maxlength=90 |
| `#answer` | `HTMLInputElement` | maxlength=100 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#deck` | `HTMLDivElement` |  |

One initial fictional card with hidden answer; Add requires trimmed nonempty prompt/response, unique monotonic ID, duplicates allowed. Reveal toggle state, Earlier swaps with prior except disabled first; Remove exact card, IDs not reused. Local Export maps prompt/response only, not order metadata/open/ID; fixture never downloads. No actual communication.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

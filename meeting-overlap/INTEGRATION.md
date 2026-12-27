# Integrating Meeting Overlap

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-meeting-overlap@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](meeting-overlap.css) and deferred [classic script](meeting-overlap.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=time |
| `#duration` | `HTMLInputElement` | type=range, min=15, max=120 |
| `#reset` | `HTMLButtonElement` |  |

Fixed three fictional time intervals. Start/duration computes strict overlap lo<hi for each interval and prints matching subset with exact shared range, count of overlapping intervals not minutes. Blank start returns unchanged, so prior results may stale. Touching endpoints not conflict. No actual calendars, coordination or scheduling.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

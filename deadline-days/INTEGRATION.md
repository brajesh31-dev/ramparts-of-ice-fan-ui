# Integrating Deadline Days

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-deadline-days@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](deadline-days.css) and deferred [classic script](deadline-days.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date |
| `#end` | `HTMLInputElement` | type=date |
| `#swap` | `HTMLButtonElement` |  |

Native two dates parsed UTC midnight difference. Positive remaining, negative overdue, equal Same day. Blank either sets Choose both dates before updating from/to/summary, previous date labels can remain. Swap exchanges raw dates. Fictional date arithmetic, not an actual deadline or reminder.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

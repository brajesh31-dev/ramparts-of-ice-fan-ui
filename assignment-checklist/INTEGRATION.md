# Integrating Assignment Checklist

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-assignment-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](assignment-checklist.css) and deferred [classic script](assignment-checklist.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=45 |
| `#add` | `HTMLButtonElement` |  |
| `#incomplete` | `HTMLInputElement` | type=checkbox |
| `#clear` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#tasks` | `HTMLDivElement` |  |

Initial three tasks with one complete; Add trimmed nonempty name appends incomplete, duplicates allowed, input retained. Unfinished-only hides complete entries but summary/progress count all. Clear completion resets flags, keeps entries/filter. Explicit local JSON export handler exists, fixture never invokes. No real school records.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

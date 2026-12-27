# Integrating Study Timetable

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-study-timetable@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](study-timetable.css) and deferred [classic script](study-timetable.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#day` | `HTMLSelectElement` |  |
| `#period` | `HTMLSelectElement` |  |
| `#subject` | `HTMLSelectElement` |  |
| `#reserve` | `HTMLButtonElement` |  |
| `#week` | `HTMLDivElement` |  |

Five days times two named periods; reserve chosen slot with selected subject, existing slot rejected and not overwritten. Clicking occupied generated button deletes mapped slot; open buttons disabled. Summary map size/10. Previous error status can remain after successful redraw; no actual scheduling or reservations.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

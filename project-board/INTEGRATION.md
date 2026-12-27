# Integrating Project Board

Proposed strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; actual publication pending, public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ramparts-project-board@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](project-board.css) and deferred [classic script](project-board.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Four fixed fictional tasks in Planned/Working/Finished. Clicking non-finished advances one stage and snapshots all tasks; Finished buttons disabled; Undo restores prior snapshot. Restore resets initial task stages and clears history. No real project assignment or workflow service.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

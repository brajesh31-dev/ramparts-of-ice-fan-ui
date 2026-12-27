# Integrating Team Roles

Held source-only because exact runtime includes fixed named franchise data. No new registry coordinate; existing source/gallery rights unchanged.

No new registry command. Use authorized illustrated source.

Use authorized [source markup](index.html) as selector contract. Load [CSS](team-roles.css) and deferred [classic script](team-roles.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#role` | `HTMLSelectElement` |  |
| `#person` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Four fixed fictional roles map to fixed franchise sample names. Assignment same role/person no-op; person may hold at most two roles; changing one role frees previous assignment, does not remove other roles. Accepted assignment snapshots whole map; Undo restores prior. Rejection leaves state/history unchanged. Held source-only due named runtime, no actual student allocation or role communication.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

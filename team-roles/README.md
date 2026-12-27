# Team Roles

![Existing authorized source illustration](assets/team-roles.webp)

Assign four unique project roles to fictional classmates with a maximum of two roles per person; move roles and undo.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed fictional roles map to fixed franchise sample names. Assignment same role/person no-op; person may hold at most two roles; changing one role frees previous assignment, does not remove other roles. Accepted assignment snapshots whole map; Undo restores prior. Rejection leaves state/history unchanged. Held source-only due named runtime, no actual student allocation or role communication.

Cards show local model role counts and assigned role labels.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](team-roles.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#role` | `HTMLSelectElement` |  |
| `#person` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#roles` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution

Held source-only because exact runtime includes fixed named franchise data. No new registry coordinate; existing source/gallery rights unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

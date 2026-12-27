# Study Segments

![Existing authorized source illustration](assets/study-segments.webp)

Record completed model study blocks for three subjects, show per-subject and total progress, and undo the most recent block.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Fixed subject done/max pairs, complete one block of selected subject if below cap, accepted change snapshots data. Rejected full subject no history; Undo restores previous; Reset initial pairs/clears history. Percent rounded from global done/max. No actual curriculum or schedule.

Segment illustrations and global percent.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](study-segments.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#subject` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#subjects` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; actual publication pending, public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ramparts-study-segments@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

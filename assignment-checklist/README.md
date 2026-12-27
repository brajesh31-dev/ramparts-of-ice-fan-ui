# Assignment Checklist

![Existing authorized source illustration](assets/assignment-checklist.webp)

Create fictional class tasks and track completion, filter unfinished items and export the real checklist.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Initial three tasks with one complete; Add trimmed nonempty name appends incomplete, duplicates allowed, input retained. Unfinished-only hides complete entries but summary/progress count all. Clear completion resets flags, keeps entries/filter. Explicit local JSON export handler exists, fixture never invokes. No real school records.

Task cards and progress fraction.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](assignment-checklist.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=45 |
| `#add` | `HTMLButtonElement` |  |
| `#incomplete` | `HTMLInputElement` | type=checkbox |
| `#clear` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#tasks` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tasks` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-assignment-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/assignment-checklist-v0.1.0/brajesh31-dev-ramparts-assignment-checklist-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.

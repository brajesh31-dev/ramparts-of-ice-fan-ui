# Study Timetable

![Existing authorized source illustration](assets/study-timetable.webp)

Reserve a fictional weekly study slot and release it, with real duplicate-slot validation.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Five days times two named periods; reserve chosen slot with selected subject, existing slot rejected and not overwritten. Clicking occupied generated button deletes mapped slot; open buttons disabled. Summary map size/10. Previous error status can remain after successful redraw; no actual scheduling or reservations.

Five day cards with two slot controls.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](study-timetable.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#day` | `HTMLSelectElement` |  |
| `#period` | `HTMLSelectElement` |  |
| `#subject` | `HTMLSelectElement` |  |
| `#reserve` | `HTMLButtonElement` |  |
| `#week` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#week` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-study-timetable@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/study-timetable-v0.1.0/brajesh31-dev-ramparts-study-timetable-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.

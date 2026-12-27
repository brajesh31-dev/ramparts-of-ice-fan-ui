# Deadline Days

![Existing authorized source illustration](assets/deadline-days.webp)

Compare two chosen study dates with an exact calendar-day difference, handling overdue dates and leap years.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native two dates parsed UTC midnight difference. Positive remaining, negative overdue, equal Same day. Blank either sets Choose both dates before updating from/to/summary, previous date labels can remain. Swap exchanges raw dates. Fictional date arithmetic, not an actual deadline or reminder.

Text difference and mirrored dates, no real countdown.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](deadline-days.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date |
| `#end` | `HTMLInputElement` | type=date |
| `#swap` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#from` | `HTMLElement` |  |
| `#to` | `HTMLElement` |  |
| `#difference` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-deadline-days@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/deadline-days-v0.1.0/brajesh31-dev-ramparts-deadline-days-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.

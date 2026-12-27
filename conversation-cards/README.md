# Conversation Cards

![Existing authorized source illustration](assets/conversation-cards.webp)

Browse harmless neutral fictional prompts by category, move forward and back through the list, and save favorite prompts locally within the session.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Three categories each three fixed neutral questions, category change resets index but preserves favorite Set; Prev/Next disabled boundaries, Favorite toggles exact prompt. Export local text array exists but not exercised. No actual message, responses or audio; music appears only as topic text in original source, not generated here.

Text prompt deck with favorite count and position.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](conversation-cards.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#category` | `HTMLSelectElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |
| `#favorite` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prompt` | `HTMLHeadingElement` |  |
| `#position` | `HTMLElement` |  |
| `#favorites` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-conversation-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign study/group activity models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/conversation-cards-v0.1.0/brajesh31-dev-ramparts-conversation-cards-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.

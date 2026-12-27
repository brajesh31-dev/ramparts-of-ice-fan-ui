# Integrating Conversation Cards

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-conversation-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](conversation-cards.css) and deferred [classic script](conversation-cards.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#category` | `HTMLSelectElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |
| `#favorite` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

Three categories each three fixed neutral questions, category change resets index but preserves favorite Set; Prev/Next disabled boundaries, Favorite toggles exact prompt. Export local text array exists but not exercised. No actual message, responses or audio; music appears only as topic text in original source, not generated here.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

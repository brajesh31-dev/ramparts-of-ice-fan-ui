# Integrating Study Timer

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ramparts-study-timer@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](study-timer.css) and deferred [classic script](study-timer.js) after nodes exist. Isolate in dedicated document/iframe instead of duplicate IDs; no import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duration` | `HTMLSelectElement` |  |
| `#start` | `HTMLButtonElement` |  |
| `#pause` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Sample durations30/60/120 seconds; monotonic deadline while running, Pause stores remaining, reset restarts chosen duration without actual scheduling. Periodic visual tick 50ms continues even paused, readout rounds one decimal. Start and duration disabled while running, Pause disabled idle; zero COMPLETE. Visual only with no audio/notification. New fixture tests deterministic duration/reset, not wall-time timing.

Host persistence or external services are outside demonstration; no real personal records. [API](API.md) · [Data contract](DATA-CONTRACT.md)

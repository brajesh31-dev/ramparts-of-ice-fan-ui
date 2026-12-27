# Winter Journal: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Blank date/title/body rejected. Save does not clear fields. Remove other entry while editing retains editing; remove same clears flag/label, not fields. Undo restores removed entry without changing current edit selection. Duplicate text/date allowed, stable ID increments and never reused, export all sorted entries existing local JSON only. No export executed.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Set title Paper record, body Small note. Add 1 ENTRIES. Click Edit existing; field loaded and button Save edit. Set title Revised record, Save edit; still1. Remove →0 and Undo →1, same revised title. No real personal journal or exported file.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check winter-journal/winter-journal.js
node --test winter-journal/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.

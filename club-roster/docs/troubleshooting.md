# Club Roster: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Trim/case-insensitive duplicate check. Add does not clear input. Failed add/undo status remains after later successes because draw does not clear it. Undo history is removal-only, not additions. Existing explicit JSON roster export would include current entries, no file created in review. Source-gallery-only due named runtime.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Replace input with neutral Paper alias and Add; 2 ALIASES. Remove newly added row, count1. Add same neutral alias again; Undo is blocked due duplicate and preserves count/history. Remove that row, Undo restores latest neutral alias. No character names used in new fixture; no export.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check club-roster/club-roster.js
node --test club-roster/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.

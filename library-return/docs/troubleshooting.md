# Library Return: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

UTC midnight and setUTCDate arithmetic, not local timezone/DST. Renewal exactly plus7, not repeated real transactions. Save redraw validates date then requests existing local JSON; no export performed. This is fictional arithmetic only, not actual time-sensitive appointment or deadlines.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Default fictional date2026-12-23 and7 days gives2026-12-30. Toggle renewal →2027-01-06 and14 MODEL DAYS. Clear date →error, previous due remains. Set neutral model date2026-12-24 restores date output. No exported file or real loan.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check library-return/library-return.js
node --test library-return/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.

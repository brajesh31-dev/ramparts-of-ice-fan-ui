# Snow Pattern Grid: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Completion remains editable; only sums checked, not uniqueness or specific solution. Every toggle pushes snapshot, clear drops history. Native disabled Undo guards empty, raw callback assumes enabled. No actual terrain, weather, science, export or navigation.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Fill cells1,4,5,10,11,16: row totals2,1,2,1; columns2,1,1,2, result All clues match! Undo removes latest fill and mismatch. Clear returns0. No actual snow or real-world inference.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check snow-pattern-grid/snow-pattern-grid.js
node --test snow-pattern-grid/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.

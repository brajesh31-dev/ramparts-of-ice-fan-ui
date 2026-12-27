# Snowy Route Map: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

This graph holds only five fictional labels with no real-world coordinates, distance, obstacle data or travel implications. Closure is a local edge flag, not actual availability. Same endpoint returns zero steps. Existing toy output only, no guidance, targeting, export or external data.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Default fictional Gate/Classroom →Gate → Hall → Classroom ·2 hops. Toggle closure, local toy display changes to Gate → Library → Club → Classroom ·3 hops. Choose endpoint Gate (same as from), zero hops. These labels are not an actual school map or route.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check snowy-route-map/snowy-route-map.js
node --test snowy-route-map/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.

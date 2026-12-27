# Temperature Card: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Native range boundaries differ by selected unit; Switch uses exact calculation and sets step any before value. Direct select can clamp an old number as bounds change; read actual field not prior value. Text one-decimal rounded; fill visual clamps model proportion. No health guidance, weather forecast, temperature calibration or download.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Set fictitious model value20 on C slider:20.0°C · 68.0°F. Switch button changes slider to68 with F selected and same displayed pair. Switch again restores20 C. Direct select F reinterprets current20 as F, not preserved conversion. This is toy arithmetic not measured temperature.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check temperature-card/temperature-card.js
node --test temperature-card/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.

# Testing Deadline Days

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test deadline-days/tests/contract.test.cjs
TEST_ONLY=deadline-days node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#swap` → `#difference` text `13 days overdue`.
2. fill `#start` with `` → `#difference` text `Choose both dates.`.
3. fill `#start` with `2026-12-23` → `#difference` text `Same day`.

Labelled date controls and text validity/readout; do not rely on old mirrored dates when invalid.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

# Testing Study Timer

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test study-timer/tests/contract.test.cjs
TEST_ONLY=study-timer node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. select `#duration` with `60` → `#readout` text `60.0`.
2. click `#reset` → `#summary` text `READY / PAUSED`.
3. select `#duration` with `120` → `#readout` text `120.0`.
4. select `#duration` with `30` → `#readout` text `30.0`.

Native controls and readable numeric seconds/state separate from ring; disabled controls expose availability.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

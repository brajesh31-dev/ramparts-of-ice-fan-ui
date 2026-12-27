# Testing Meeting Overlap

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test meeting-overlap/tests/contract.test.cjs
TEST_ONLY=meeting-overlap node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. fill `#start` with `13:30` → `#summary` text `1 OVERLAPS`.
2. fill `#start` with `16:00` → `#summary` text `0 OVERLAPS`.
3. fill `#start` with `` → `#summary` text `0 OVERLAPS`.
4. click `#reset` → `#summary` text `2 OVERLAPS` (12:15–13:15 overlaps two fictional intervals).

Native time/range labels, per-card hit attribute plus text result, count independent color.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

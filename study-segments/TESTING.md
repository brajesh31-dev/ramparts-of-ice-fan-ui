# Testing Study Segments

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test study-segments/tests/contract.test.cjs
TEST_ONLY=study-segments node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#add` → `#total` text `4/12 blocks`.
2. click `#add` → `#total` text `5/12 blocks`.
3. click `#undo` → `#total` text `4/12 blocks`.
4. click `#reset` → `#total` text `3/12 blocks`.

Native subject/action controls and text counts; segment symbols represent completion, summary separate.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

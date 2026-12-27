# Testing Assignment Checklist

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test assignment-checklist/tests/contract.test.cjs
TEST_ONLY=assignment-checklist node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. press `#incomplete` with `Space` → `#summary` text `1/3 COMPLETE`.
2. click `#add` → `#summary` text `1/4 COMPLETE`.
3. click `#clear` → `#summary` text `0/4 COMPLETE`.

Generated labelled checkboxes recreated on toggle; filter may remove focused completed row. Text global completion, native filter available.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

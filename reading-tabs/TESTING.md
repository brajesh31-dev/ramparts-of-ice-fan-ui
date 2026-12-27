# Testing Reading Tabs

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test reading-tabs/tests/contract.test.cjs
TEST_ONLY=reading-tabs node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#mark` → `#summary` text `1 SAVED TABS`.
2. fill `#page` with `50` → `#page-label` text `Page 50/100`.
3. click `#mark` → `#summary` text `1 SAVED TABS`.
4. fill `#page` with `75` → `#page-label` text `Page 75/100`.
5. click `#jump` → `#page-label` text `Page 50/100`.

Native slider/color/actions; tab position text includes color/page. Read current page label, not solely geometric position.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

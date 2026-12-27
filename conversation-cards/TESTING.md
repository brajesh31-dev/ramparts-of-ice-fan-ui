# Testing Conversation Cards

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test conversation-cards/tests/contract.test.cjs
TEST_ONLY=conversation-cards node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#favorite` → `#favorites` text `1 favorites`.
2. click `#next` → `#position` text `2 / 3`.
3. select `#category` with `Weather` → `#position` text `1 / 3`.
4. select `#category` with `School` → `#favorites` text `1 favorites`.
5. click `#favorite` → `#favorites` text `0 favorites`.

Native category and prev/next with disabled boundaries, Favorite aria-pressed, text position/count. No personal responses collected.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

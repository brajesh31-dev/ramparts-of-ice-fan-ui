# Testing Flashcard Review

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test flashcard-review/tests/contract.test.cjs
TEST_ONLY=flashcard-review node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#reveal` → `#summary` text `0/4 COMPLETE`.
2. click `#again` → `#term` text `Metaphor`.
3. click `#reveal` → `#summary` text `0/4 COMPLETE`.
4. click `#known` → `#summary` text `1/4 COMPLETE`.
5. click `#reset` → `#summary` text `0/4 COMPLETE`.

Native buttons disabled until answer revealed; text term/status and completion meter, hidden answer attribute.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

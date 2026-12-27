# Testing Activity Poll

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test activity-poll/tests/contract.test.cjs
TEST_ONLY=activity-poll node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#vote` → `#winner` text `Leading: Art table`.
2. click `#undo` → `#winner` text `Tie: Art table, Reading club`.
3. click `#undo` → `#winner` text `Leading: Art table`.
4. click `#undo` → `#winner` text `No votes`.
5. click `#reset` → `#summary` text `2 MODEL VOTES`.

Native choice/Undo/Reset, readable tally and winner; bar width normalized to leader count not percent of voters.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

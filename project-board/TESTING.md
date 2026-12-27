# Testing Project Board

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test project-board/tests/contract.test.cjs
TEST_ONLY=project-board node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. named `Outline poster` → `#summary` text `1/4 FINISHED`.
2. named `Outline poster` → `#summary` text `2/4 FINISHED`.
3. click `#undo` → `#summary` text `1/4 FINISHED`.
4. click `#reset` → `#summary` text `1/4 FINISHED`.

Named task buttons in labeled columns, disabled Finished buttons; rebuilding board can lose focus. Summary is count finished, not count moved.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

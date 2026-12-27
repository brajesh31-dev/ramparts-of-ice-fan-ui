# Testing Team Roles

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test team-roles/tests/contract.test.cjs
TEST_ONLY=team-roles node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#assign` → `#summary` text `2/4 ASSIGNED`.
2. select `#role` with `Writing` → `#summary` text `2/4 ASSIGNED`.
3. click `#assign` → `#summary` text `3/4 ASSIGNED`.
4. select `#role` with `Presenter` → `#summary` text `3/4 ASSIGNED`.
5. click `#assign` → `#status` text `Classmate already has two roles.`.
6. click `#undo` → `#summary` text `2/4 ASSIGNED`.

Native role/person selectors, text counts per card. Fixture uses initial person selection without repeating franchise names, tests cap and Undo.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

# Testing Study Timetable

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test study-timetable/tests/contract.test.cjs
TEST_ONLY=study-timetable node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#reserve` → `#summary` text `1/10 RESERVED`.
2. click `#reserve` → `#status` text `Slot already reserved.`.
3. named `Mon Lunch Math` → `#summary` text `0/10 RESERVED`.
4. select `#period` with `After class` → `#summary` text `0/10 RESERVED`.
5. click `#reserve` → `#summary` text `1/10 RESERVED`.

Native day/period/subject selects; generated named button includes day/period/subject or Open. Redraw may lose focus; click occupied releases only it.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

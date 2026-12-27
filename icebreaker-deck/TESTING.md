# Testing Icebreaker Deck

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing pinned browser setup:

```sh
node --test icebreaker-deck/tests/contract.test.cjs
TEST_ONLY=icebreaker-deck node tools/test-components.cjs
```

New static contract verifies exact runtime/artwork bytes, native IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `2 CARDS`.
2. named `Reveal 2` → `#deck .card:nth-child(2) p` text `A winter garden.`.
3. named `Earlier 2` → `#deck .card:first-child h3` text `What should we draw?`.
4. named `Remove 2` → `#summary` text `1 CARDS`.

Generated reveal/hide/earlier/remove buttons name ID, disabled boundary; redraw can lose focus. Text answer hidden until Reveal.

New fixture assertions source-derived, actual hosted/browser verification pending. No downloads, audio or real-world actions in fixture. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)

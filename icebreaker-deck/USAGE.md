# Use Icebreaker Deck

Open [the source demo](index.html) from fresh state using only benign invented inputs.

1. click `#add` → `#summary` text `2 CARDS`.
2. named `Reveal 2` → `#deck .card:nth-child(2) p` text `A winter garden.`.
3. named `Earlier 2` → `#deck .card:first-child h3` text `What should we draw?`.
4. named `Remove 2` → `#summary` text `1 CARDS`.

One initial fictional card with hidden answer; Add requires trimmed nonempty prompt/response, unique monotonic ID, duplicates allowed. Reveal toggle state, Earlier swaps with prior except disabled first; Remove exact card, IDs not reused. Local Export maps prompt/response only, not order metadata/open/ID; fixture never downloads. No actual communication.

No actual booking, assignment, messages, calendar or external action. [Testing](TESTING.md)

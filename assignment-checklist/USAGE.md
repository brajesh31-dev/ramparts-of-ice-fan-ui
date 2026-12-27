# Use Assignment Checklist

Open [the source demo](index.html) from fresh state using only benign invented inputs.

1. press `#incomplete` with `Space` → `#summary` text `1/3 COMPLETE`.
2. click `#add` → `#summary` text `1/4 COMPLETE`.
3. click `#clear` → `#summary` text `0/4 COMPLETE`.

Initial three tasks with one complete; Add trimmed nonempty name appends incomplete, duplicates allowed, input retained. Unfinished-only hides complete entries but summary/progress count all. Clear completion resets flags, keeps entries/filter. Explicit local JSON export handler exists, fixture never invokes. No real school records.

No actual booking, assignment, messages, calendar or external action. [Testing](TESTING.md)

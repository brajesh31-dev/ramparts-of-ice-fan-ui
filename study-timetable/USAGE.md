# Use Study Timetable

Open [the source demo](index.html) from fresh state using only benign invented inputs.

1. click `#reserve` → `#summary` text `1/10 RESERVED`.
2. click `#reserve` → `#status` text `Slot already reserved.`.
3. named `Mon Lunch Math` → `#summary` text `0/10 RESERVED`.
4. select `#period` with `After class` → `#summary` text `0/10 RESERVED`.
5. click `#reserve` → `#summary` text `1/10 RESERVED`.

Five days times two named periods; reserve chosen slot with selected subject, existing slot rejected and not overwritten. Clicking occupied generated button deletes mapped slot; open buttons disabled. Summary map size/10. Previous error status can remain after successful redraw; no actual scheduling or reservations.

No actual booking, assignment, messages, calendar or external action. [Testing](TESTING.md)

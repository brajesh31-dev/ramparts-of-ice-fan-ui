# Use Meeting Overlap

Open [the source demo](index.html) from fresh state using only benign invented inputs.

1. fill `#start` with `13:30` → `#summary` text `1 OVERLAPS`.
2. fill `#start` with `16:00` → `#summary` text `0 OVERLAPS`.
3. fill `#start` with `` → `#summary` text `0 OVERLAPS`.
4. click `#reset` → `#summary` text `2 OVERLAPS` (12:15–13:15 overlaps two fictional intervals).

Fixed three fictional time intervals. Start/duration computes strict overlap lo<hi for each interval and prints matching subset with exact shared range, count of overlapping intervals not minutes. Blank start returns unchanged, so prior results may stale. Touching endpoints not conflict. No actual calendars, coordination or scheduling.

No actual booking, assignment, messages, calendar or external action. [Testing](TESTING.md)

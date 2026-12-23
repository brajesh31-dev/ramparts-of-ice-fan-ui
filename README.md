# The Ramparts of Ice – Unofficial Fan UI

25 independent functional classroom, study, friendship, school record and winter puzzle instruments. Inspired by The Ramparts of Ice (Koori no Jouheki), ranked #5 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Project Board](project-board/): Move fictional group-project tasks across planned, working and finished columns, keep completed counts and undo the last move.
- [Team Roles](team-roles/): Assign four unique project roles to fictional classmates with a maximum of two roles per person; move roles and undo.
- [Study Timetable](study-timetable/): Reserve a fictional weekly study slot and release it, with real duplicate-slot validation.
- [Deadline Days](deadline-days/): Compare two chosen study dates with an exact calendar-day difference, handling overdue dates and leap years.
- [Meeting Overlap](meeting-overlap/): Check a fictional study meeting’s start and duration against fixed classroom events, calculating exact intersecting time intervals.
- [Flashcard Review](flashcard-review/): Review fictional vocabulary flashcards, reveal the answer, mark understood or revisit, and show session completion.
- [Study Timer](study-timer/): Use a local model study timer with start, pause and reset, showing remaining time and a real progress ring.
- [Assignment Checklist](assignment-checklist/): Create fictional class tasks and track completion, filter unfinished items and export the real checklist.
- [Study Segments](study-segments/): Record completed model study blocks for three subjects, show per-subject and total progress, and undo the most recent block.
- [Reading Tabs](reading-tabs/): Mark a current reading location in a fictional notebook with three named chapter tabs, jump to saved points and export them.
- [Conversation Cards](conversation-cards/): Browse harmless neutral fictional prompts by category, move forward and back through the list, and save favorite prompts locally within the session.
- [Icebreaker Deck](icebreaker-deck/): Build and reorder a small deck of fictional club conversation starters; hide or reveal answers and export the exact deck.
- [Activity Poll](activity-poll/): Compare a fictional group’s preferences for three school activities using editable anonymous sample votes and a live tally; no collection of real personal data.
- [Club Poster](club-poster/): Compose a fictional school club poster with heading, accent color and alignment; export the exact SVG layout.
- [Club Roster](club-roster/): Manage fictional club member aliases with unique names and selected roles, reject duplicate aliases and undo a removal.
- [Library Browser](library-browser/): Search a fictional school library by title and shelf, sort by page count, and inspect the selected book’s details.
- [Library Return](library-return/): Calculate the fictional return deadline from a checkout date and selected loan duration, plus a modeled renewal, including leap-day and year rollover.
- [Locker Kit](locker-kit/): Arrange fictional school-supply tokens in six locker slots, enforce unique item placement and undo the last change.
- [School Note](school-note/): Compose fictional school stationery, adjust type size and alignment, and download actual plain text; no messaging or real contact.
- [Winter Journal](winter-journal/): Create and edit fictional journal entries, remove and restore them, then export a local structured record. The session is not shared or stored online.
- [Snowflake Maker](snowflake-maker/): Create a simple decorative snowflake by rotating symmetric branches and vary branch count and length; export an original vector design.
- [Snow Pattern Grid](snow-pattern-grid/): Fill a 4×4 pixel pattern by matching model row and column totals; undo any edit and verify a completed solution.
- [Winter Memory](winter-memory/): Find matching fictional winter symbols by revealing pairs, count attempts and preserve matched cards until reset.
- [Temperature Card](temperature-card/): Convert a chosen illustrative Celsius or Fahrenheit value using exact arithmetic and update the model thermometer; not a real weather reading.
- [Snowy Route Map](snowy-route-map/): Find the fewest-hop route between fictional school landmarks on an illustrative map and close a hallway to see a different route.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.

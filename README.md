# The Ramparts of Ice – Unofficial Fan UI

25 independent functional classroom, study, friendship, school record and winter puzzle instruments. Inspired by The Ramparts of Ice (Koori no Jouheki), ranked #5 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

![Existing original winter school diary cover](art/diary-cover.webp)

[Live source gallery](https://brajesh31-dev.github.io/ramparts-of-ice-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent native controls · 26 existing illustrations · fictional local models · zero runtime dependencies.** Mist-blue, slate and lavender school diary panels pair textured illustrations with actual editable native model state. Use invented records only: no real assessment, profiling, scheduling, weather service, navigation or targeting.

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture](#architecture)
- [Strict distribution](#strict-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Run locally

Serve complete authorized source over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. Filter and search the original chapter cards, select Try to load a standalone page in a same-origin preview, or open its independent link. Filtering changes visible cards, not the chapter model; changing preview document or reloading initializes local state. Native runtime requires no account or external service.

The five actual gallery categories:

- Classroom plans: 5 controls.
- Study desk: 5 controls.
- Friendship activities: 5 controls.
- School records: 5 controls.
- Winter puzzles: 5 controls.

## Components

All source pages and 26 existing illustration references are preserved. 23 individual original-code GitHub versions and the umbrella have been verified; Team Roles and Club Roster remain source-only due named data.

| Group | Chapter and source art | Functional model | Verified GitHub strict v0.1.0 |
|---|---|---|---|
| Classroom plans | ![Existing Project Board illustration](project-board/assets/project-board.webp) [Project Board](project-board/) | Move fictional group-project tasks across planned, working and finished columns, keep completed counts and undo the last move. | @brajesh31-dev/ramparts-project-board@0.1.0 (GitHub verified) |
| Classroom plans | ![Existing Team Roles illustration](team-roles/assets/team-roles.webp) [Team Roles](team-roles/) | Assign four unique project roles to fictional classmates with a maximum of two roles per person; move roles and undo. | Source-only (named runtime) |
| Classroom plans | ![Existing Study Timetable illustration](study-timetable/assets/study-timetable.webp) [Study Timetable](study-timetable/) | Reserve a fictional weekly study slot and release it, with real duplicate-slot validation. | @brajesh31-dev/ramparts-study-timetable@0.1.0 (GitHub verified) |
| Classroom plans | ![Existing Deadline Days illustration](deadline-days/assets/deadline-days.webp) [Deadline Days](deadline-days/) | Compare two chosen study dates with an exact calendar-day difference, handling overdue dates and leap years. | @brajesh31-dev/ramparts-deadline-days@0.1.0 (GitHub verified) |
| Classroom plans | ![Existing Meeting Overlap illustration](meeting-overlap/assets/meeting-overlap.webp) [Meeting Overlap](meeting-overlap/) | Check a fictional study meeting’s start and duration against fixed classroom events, calculating exact intersecting time intervals. | @brajesh31-dev/ramparts-meeting-overlap@0.1.0 (GitHub verified) |
| Study desk | ![Existing Flashcard Review illustration](flashcard-review/assets/flashcard-review.webp) [Flashcard Review](flashcard-review/) | Review fictional vocabulary flashcards, reveal the answer, mark understood or revisit, and show session completion. | @brajesh31-dev/ramparts-flashcard-review@0.1.0 (GitHub verified) |
| Study desk | ![Existing Study Timer illustration](study-timer/assets/study-timer.webp) [Study Timer](study-timer/) | Use a local model study timer with start, pause and reset, showing remaining time and a real progress ring. | @brajesh31-dev/ramparts-study-timer@0.1.0 (GitHub verified) |
| Study desk | ![Existing Assignment Checklist illustration](assignment-checklist/assets/assignment-checklist.webp) [Assignment Checklist](assignment-checklist/) | Create fictional class tasks and track completion, filter unfinished items and export the real checklist. | @brajesh31-dev/ramparts-assignment-checklist@0.1.0 (GitHub verified) |
| Study desk | ![Existing Study Segments illustration](study-segments/assets/study-segments.webp) [Study Segments](study-segments/) | Record completed model study blocks for three subjects, show per-subject and total progress, and undo the most recent block. | @brajesh31-dev/ramparts-study-segments@0.1.0 (GitHub verified) |
| Study desk | ![Existing Reading Tabs illustration](reading-tabs/assets/reading-tabs.webp) [Reading Tabs](reading-tabs/) | Mark a current reading location in a fictional notebook with three named chapter tabs, jump to saved points and export them. | @brajesh31-dev/ramparts-reading-tabs@0.1.0 (GitHub verified) |
| Friendship activities | ![Existing Conversation Cards illustration](conversation-cards/assets/conversation-cards.webp) [Conversation Cards](conversation-cards/) | Browse harmless neutral fictional prompts by category, move forward and back through the list, and save favorite prompts locally within the session. | @brajesh31-dev/ramparts-conversation-cards@0.1.0 (GitHub verified) |
| Friendship activities | ![Existing Icebreaker Deck illustration](icebreaker-deck/assets/icebreaker-deck.webp) [Icebreaker Deck](icebreaker-deck/) | Build and reorder a small deck of fictional club conversation starters; hide or reveal answers and export the exact deck. | @brajesh31-dev/ramparts-icebreaker-deck@0.1.0 (GitHub verified) |
| Friendship activities | ![Existing Activity Poll illustration](activity-poll/assets/activity-poll.webp) [Activity Poll](activity-poll/) | Compare a fictional group’s preferences for three school activities using editable anonymous sample votes and a live tally; no collection of real personal data. | @brajesh31-dev/ramparts-activity-poll@0.1.0 (GitHub verified) |
| Friendship activities | ![Existing Club Poster illustration](club-poster/assets/club-poster.webp) [Club Poster](club-poster/) | Compose a fictional school club poster with heading, accent color and alignment; export the exact SVG layout. | @brajesh31-dev/ramparts-club-poster@0.1.0 (GitHub verified) |
| Friendship activities | ![Existing Club Roster illustration](club-roster/assets/club-roster.webp) [Club Roster](club-roster/) | Manage fictional club member aliases with unique names and selected roles, reject duplicate aliases and undo a removal. | Source-only (named runtime) |
| School records | ![Existing Library Browser illustration](library-browser/assets/library-browser.webp) [Library Browser](library-browser/) | Search a fictional school library by title and shelf, sort by page count, and inspect the selected book’s details. | @brajesh31-dev/ramparts-library-browser@0.1.0 (GitHub verified) |
| School records | ![Existing Library Return illustration](library-return/assets/library-return.webp) [Library Return](library-return/) | Calculate the fictional return deadline from a checkout date and selected loan duration, plus a modeled renewal, including leap-day and year rollover. | @brajesh31-dev/ramparts-library-return@0.1.0 (GitHub verified) |
| School records | ![Existing Locker Kit illustration](locker-kit/assets/locker-kit.webp) [Locker Kit](locker-kit/) | Arrange fictional school-supply tokens in six locker slots, enforce unique item placement and undo the last change. | @brajesh31-dev/ramparts-locker-kit@0.1.0 (GitHub verified) |
| School records | ![Existing School Note illustration](school-note/assets/school-note.webp) [School Note](school-note/) | Compose fictional school stationery, adjust type size and alignment, and download actual plain text; no messaging or real contact. | @brajesh31-dev/ramparts-school-note@0.1.0 (GitHub verified) |
| School records | ![Existing Winter Journal illustration](winter-journal/assets/winter-journal.webp) [Winter Journal](winter-journal/) | Create and edit fictional journal entries, remove and restore them, then export a local structured record. The session is not shared or stored online. | @brajesh31-dev/ramparts-winter-journal@0.1.0 (GitHub verified) |
| Winter puzzles | ![Existing Snowflake Maker illustration](snowflake-maker/assets/snowflake-maker.webp) [Snowflake Maker](snowflake-maker/) | Create a simple decorative snowflake by rotating symmetric branches and vary branch count and length; export an original vector design. | @brajesh31-dev/ramparts-snowflake-maker@0.1.0 (GitHub verified) |
| Winter puzzles | ![Existing Snow Pattern Grid illustration](snow-pattern-grid/assets/snow-pattern-grid.webp) [Snow Pattern Grid](snow-pattern-grid/) | Fill a 4×4 pixel pattern by matching model row and column totals; undo any edit and verify a completed solution. | @brajesh31-dev/ramparts-snow-pattern-grid@0.1.0 (GitHub verified) |
| Winter puzzles | ![Existing Winter Memory illustration](winter-memory/assets/winter-memory.webp) [Winter Memory](winter-memory/) | Find matching fictional winter symbols by revealing pairs, count attempts and preserve matched cards until reset. | @brajesh31-dev/ramparts-winter-memory@0.1.0 (GitHub verified) |
| Winter puzzles | ![Existing Temperature Card illustration](temperature-card/assets/temperature-card.webp) [Temperature Card](temperature-card/) | Convert a chosen illustrative Celsius or Fahrenheit value using exact arithmetic and update the model thermometer; not a real weather reading. | @brajesh31-dev/ramparts-temperature-card@0.1.0 (GitHub verified) |
| Winter puzzles | ![Existing Snowy Route Map illustration](snowy-route-map/assets/snowy-route-map.webp) [Snowy Route Map](snowy-route-map/) | Fixed cartoon graph hop-count toy with one abstract connection toggle; no real geography, navigation or targeting. | @brajesh31-dev/ramparts-snowy-route-map@0.1.0 (GitHub verified) |

## Worked chapter recipes

Expected synthetic native actions from actual source/test logic, not a newly observed browser pass. No actual files exported, communications, bookings, personal record processing or sound generation in this audit.

### Project Board

**Try:** Activate Outline poster twice, then Undo.

**Expected:** 2/4 FINISHED, then 1/4 FINISHED.

**Model boundary:** One card advances per activation through three local columns; finished count follows task states. Undo restores previous snapshot. See [source page](project-board/index.html), [runtime](project-board/project-board.js) and [style](project-board/project-board.css).

### Team Roles

**Try:** Assign Writing to first sample participant then attempt Presenter; Undo.

**Expected:** First participant 2/2, cap warning on third, then 2/4 ASSIGNED.

**Model boundary:** One role assigned to one key; maximum two roles per participant. Named hardcoded source stays held, no actual assignment or profiling. See [source page](team-roles/index.html), [runtime](team-roles/team-roles.js) and [style](team-roles/team-roles.css).

### Study Timetable

**Try:** Reserve initial mock slot twice, release the visible slot.

**Expected:** 1/10 RESERVED, duplicate warning, then 0/10 RESERVED.

**Model boundary:** Only local day/slot key is occupied; subject label does not create separate slot. No actual booking. See [source page](study-timetable/index.html), [runtime](study-timetable/study-timetable.js) and [style](study-timetable/study-timetable.css).

### Deadline Days

**Try:** Swap initial dates; set 2028-02-28 and 2028-03-01.

**Expected:** 13 days overdue, then 2 days remaining.

**Model boundary:** Whole UTC calendar days including leap date, not a legal or actual study deadline. See [source page](deadline-days/index.html), [runtime](deadline-days/deadline-days.js) and [style](deadline-days/deadline-days.css).

### Meeting Overlap

**Try:** Set mock start to 14:00.

**Expected:** No conflicts.

**Model boundary:** Initial two sample overlaps are clipped intervals, not a booking or external calendar. Treat time fields as synthetic only. See [source page](meeting-overlap/index.html), [runtime](meeting-overlap/meeting-overlap.js) and [style](meeting-overlap/meeting-overlap.css).

### Flashcard Review

**Try:** Reveal first, Again, reveal second, Known.

**Expected:** Metaphor after Again; then 1/4 COMPLETE.

**Model boundary:** Reveal enables review; Again postpones rather than marks known, native local card state only. See [source page](flashcard-review/index.html), [runtime](flashcard-review/flashcard-review.js) and [style](flashcard-review/flashcard-review.css).

### Study Timer

**Try:** Set duration 60, Start, Pause, Reset.

**Expected:** RUNNING, READY / PAUSED, then 60.0.

**Model boundary:** Real local elapsed timer and progress projection, not individualized learning recommendation. See [source page](study-timer/index.html), [runtime](study-timer/study-timer.js) and [style](study-timer/study-timer.css).

### Assignment Checklist

**Try:** Add default task, mark Review diagram, enable incomplete filter.

**Expected:** 2/4 COMPLETE and two visible rows.

**Model boundary:** Filter projection leaves whole task record intact; existing optional JSON download not exercised. See [source page](assignment-checklist/index.html), [runtime](assignment-checklist/assignment-checklist.js) and [style](assignment-checklist/assignment-checklist.css).

### Study Segments

**Try:** Add default subject block then Undo.

**Expected:** 3/12 blocks initially, first subject 2/4, then 3/12 blocks.

**Model boundary:** Per-subject bounded counts, newest accepted block reversed; no personal study monitoring. See [source page](study-segments/index.html), [runtime](study-segments/study-segments.js) and [style](study-segments/study-segments.css).

### Reading Tabs

**Try:** Mark initial page, enter 75/Peach and Mark, select Blue and Jump.

**Expected:** Page field 25 on jump.

**Model boundary:** Independent bookmark mapping, jump changes page to stored value, not navigation or file retrieval. See [source page](reading-tabs/index.html), [runtime](reading-tabs/reading-tabs.js) and [style](reading-tabs/reading-tabs.css).

### Conversation Cards

**Try:** Next, Favorite, select Weather.

**Expected:** 1 favorites, prompt includes sky.

**Model boundary:** Local index and favorites only, no inferred interests or actual weather information. See [source page](conversation-cards/index.html), [runtime](conversation-cards/conversation-cards.js) and [style](conversation-cards/conversation-cards.css).

### Icebreaker Deck

**Try:** Add default card, Reveal 2, Earlier 2.

**Expected:** Second answer A winter garden; reordering moves second card earlier.

**Model boundary:** Reveal is a local card flag; native reorder changes order. No actual communication. See [source page](icebreaker-deck/index.html), [runtime](icebreaker-deck/icebreaker-deck.js) and [style](icebreaker-deck/icebreaker-deck.css).

### Activity Poll

**Try:** Vote once at default activity and Undo.

**Expected:** Leading: Art table, then Tie.

**Model boundary:** Anonymous synthetic vote counts; undo removes one accepted vote; never actual participants or profiling. See [source page](activity-poll/index.html), [runtime](activity-poll/activity-poll.js) and [style](activity-poll/activity-poll.css).

### Club Poster

**Try:** Set title Winter art and align start.

**Expected:** SVG title x=24.

**Model boundary:** Decorative text/color/anchor positions; no official insignia or actual poster export. See [source page](club-poster/index.html), [runtime](club-poster/club-poster.js) and [style](club-poster/club-poster.css).

### Club Roster

**Try:** Add neutral sample alias, repeat same alias, remove that row and Undo.

**Expected:** Duplicate alias warning; restored row.

**Model boundary:** Case-insensitive unique names, undo removal only, reject restore collision. Held named source runtime; not actual roster. See [source page](club-roster/index.html), [runtime](club-roster/club-roster.js) and [style](club-roster/club-roster.css).

### Library Browser

**Try:** Select Stories shelf, order pages and inspect Paper animals.

**Expected:** Sky stories, Paper animals, Winter sketches; 48 pages in detail.

**Model boundary:** Fixed invented books, intersected shelf/search and order, no library lookup. See [source page](library-browser/index.html), [runtime](library-browser/library-browser.js) and [style](library-browser/library-browser.css).

### Library Return

**Try:** Toggle renewal on initial synthetic checkout.

**Expected:** 2026-12-30 to 2027-01-06.

**Model boundary:** Local duration and seven-day renewal arithmetic, not an actual loan. See [source page](library-return/index.html), [runtime](library-return/library-return.js) and [style](library-return/library-return.css).

### Locker Kit

**Try:** Click empty Slot 2 with duplicate selected item, then Pencil case and click; Undo.

**Expected:** Duplicate warning, 3/6 FILLED, then 2/6 FILLED.

**Model boundary:** One token per locker placement; snapshot undo. Not an actual physical locker or security feature. See [source page](locker-kit/index.html), [runtime](locker-kit/locker-kit.js) and [style](locker-kit/locker-kit.css).

### School Note

**Try:** Enter Art club and size 24, choose center.

**Expected:** Preview body CSS font-size 24px.

**Model boundary:** Text and style local only; no actual note sending or download in audit. See [source page](school-note/index.html), [runtime](school-note/school-note.js) and [style](school-note/school-note.css).

### Winter Journal

**Try:** Save default synthetic entry, Edit 1, change body, Save, Remove 1, Undo.

**Expected:** Edited fictional entry restored.

**Model boundary:** Edit updates record, Undo restores removed entry only, not edits; never actual private diary. See [source page](winter-journal/index.html), [runtime](winter-journal/winter-journal.js) and [style](winter-journal/winter-journal.css).

### Snowflake Maker

**Try:** Set count eight, length 100.

**Expected:** 24 SVG lines; first y2=40.

**Model boundary:** Repeated decorative geometry, not physical or scientific snowflake model; no SVG export executed. See [source page](snowflake-maker/index.html), [runtime](snowflake-maker/snowflake-maker.js) and [style](snowflake-maker/snowflake-maker.css).

### Snow Pattern Grid

**Try:** Fill cells 1,4,5,10,11,16; Undo.

**Expected:** All clues match!, then Match row and column totals.

**Model boundary:** Tests row/column sums only, not an exact hidden arrangement. Decorative grid puzzle. See [source page](snow-pattern-grid/index.html), [runtime](snow-pattern-grid/snow-pattern-grid.js) and [style](snow-pattern-grid/snow-pattern-grid.css).

### Winter Memory

**Try:** Reveal Card 1 and Card 4, then mismatched pair; Hide.

**Expected:** 1/4 pairs remains, mismatched card returns face-down.

**Model boundary:** Matched cards persist; explicit Hide for mismatches. No wagering or gambling. See [source page](winter-memory/index.html), [runtime](winter-memory/winter-memory.js) and [style](winter-memory/winter-memory.css).

### Temperature Card

**Try:** Switch initial value to Fahrenheit, enter 68, then 70 and Switch.

**Expected:** 0.0°C · 32.0°F; 20.0°C · 68.0°F; 21.1°C · 70.0°F.

**Model boundary:** Switch converts equivalent value; unit selector instead reinterprets numeric input. Rounded output and clamped decorative bar; no actual measurement/weather/medical advice. See [source page](temperature-card/index.html), [runtime](temperature-card/temperature-card.js) and [style](temperature-card/temperature-card.css).

### Snowy Route Map

**Try:** Toggle closed connection in fixed cartoon graph, then choose same start/end.

**Expected:** 2 hops before change, 3 hops after, 0 hops for same node.

**Model boundary:** Fixed toy graph only, no actual geography, routes, navigation, targeting or safety guidance. See [source page](snowy-route-map/index.html), [runtime](snowy-route-map/snowy-route-map.js) and [style](snowy-route-map/snowy-route-map.css).

## Architecture

The gallery selects an actual local document, rather than simulating a control. Each standalone chapter owns matching native HTML, JS IIFE, CSS and illustration. Selectors are document-local by design; do not combine multiple components with colliding IDs in one document. Each script receives genuine native input/change/click events and projects closure state into text, SVG or CSS. No shared backend, exported constructor, custom-element registration or documented custom event API.

```mermaid
flowchart TD
  A[Illustrated source gallery] --> B[Search and category]
  B --> C[Independent iframe]
  C --> D[Native labels and input handlers]
  D --> E[Fictional local state]
  E --> F[Text, CSS or decorative SVG]
  E --> G[Optional local file definition]
  H[Strict original-code archive] --> I[Actual installed JS and CSS]
  I --> J[Compatible isolated host document]
  J --> K[Exact response bytes and state evidence]
```

Strict consumers supply their own compatible labels, IDs, cleared visuals and local synthetic values before script executes. Existing authorized source markup/art can be test fixture outside archive, never package bytes. See [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md).

## Strict distribution

Baseline ca5823adb6b9300f9ac8a2c553f7da641d837752. At the original baseline no releases or visible packages were observed; original manifest version is not publication. Private source guards are enabled for all 26 illustrated manifests while retaining their names and versions. Source archive verifier expects illustrated HTML/WebP, not strict original-code distribution proof.

Verified GitHub strict v0.1.0: 23 reviewed generic original JS/CSS pairs plus umbrella @brajesh31-dev/ramparts-of-ice-fan-ui; Team Roles and Club Roster held source-only because named runtime values are coupled to model. No rewriting to force eligibility. Three destination/scope forms (organization GitHub, personal npm, organization npm) contain 24 identities each, 72 offline-verified archive variants. Public npm staging deferred.

Strict packages omit HTML, all source or neutral replacement art, examples, new source-side types, named franchise values, media/audio/tools/dependencies. Allow exact original eligible scripts/styles, approved code-focused docs/license/metadata only.

For a verified release archive, install in isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Review actual exports and independent source DOM API, supply compatible labeled neutral host markup and cleared artwork, and verify actual installed browser JS/CSS bytes, not source fallback. [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md).

## Verification and accessibility

Existing suite defines all 25 chapters at 930, 390 and 320 CSS pixels (75 cases), plus three gallery width cases. Image decode, initial horizontal overflow, native interaction assertions, console errors, small reduced-motion context. Original suite includes local file export cases; this documentation audit does not invoke them. In separately authorized test runtime:

    TEST_ONLY=project-board,deadline-days,temperature-card node tools/test-components.cjs

Source and archive/browser installed proof remain independent. Existing source offline archive verifier covers 26 art-bearing manifests; it is not strict candidate verification. Separate hosted verification and actual registry/release evidence are recorded below. See [Testing](docs/TESTING.md).

Native labels and focus-visible styles, text count/validation, keyboard controls and reduced motion require actual review. Rebuilt project columns, roster rows, deck cards and puzzle cells may replace focused nodes; test after updates. A decorative temperature scale or hop count is not actual measurement or navigation. No certification. See [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Native source and strict host |
| [Packages](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Strict original-code and independent evidence |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native state and remaining limits |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Private reports and synthetic local data |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Rights and design |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful maintenance |

No real health, clinical or relationship assessment, actual personal data, bookings, communications, navigation, targeting, harmful guidance, audio/music, or actual file export performed by this audit.

## Verified distribution

The [release inventory](docs/STAGING-INVENTORY.md) records 24 public GitHub package versions and named prereleases (23 controls plus umbrella) with 72 matching release attachments; 48 npm scope-specific archives are prepared offline, not submitted.

    npm install @brajesh31-dev/ramparts-of-ice-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

### Public versioned downloads

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/v0.1.0/brajesh31-dev-ramparts-of-ice-fan-ui-0.1.0.tgz) · [Project Board v0.1.0 archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/project-board-v0.1.0/brajesh31-dev-ramparts-project-board-0.1.0.tgz). Both downloaded without authentication, matched their recorded SHA-256, and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; use versioned release links rather than Latest for previews.

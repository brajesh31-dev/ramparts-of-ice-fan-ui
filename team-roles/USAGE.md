# Use Team Roles

Open [the source demo](index.html) from fresh state using only benign invented inputs.

1. click `#assign` → `#summary` text `2/4 ASSIGNED`.
2. select `#role` with `Writing` → `#summary` text `2/4 ASSIGNED`.
3. click `#assign` → `#summary` text `3/4 ASSIGNED`.
4. select `#role` with `Presenter` → `#summary` text `3/4 ASSIGNED`.
5. click `#assign` → `#status` text `Classmate already has two roles.`.
6. click `#undo` → `#summary` text `2/4 ASSIGNED`.

Four fixed fictional roles map to fixed franchise sample names. Assignment same role/person no-op; person may hold at most two roles; changing one role frees previous assignment, does not remove other roles. Accepted assignment snapshots whole map; Undo restores prior. Rejection leaves state/history unchanged. Held source-only due named runtime, no actual student allocation or role communication.

No actual booking, assignment, messages, calendar or external action. [Testing](TESTING.md)

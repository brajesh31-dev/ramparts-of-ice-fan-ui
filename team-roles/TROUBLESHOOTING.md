# Troubleshooting Team Roles

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](team-roles.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Four fixed fictional roles map to fixed franchise sample names. Assignment same role/person no-op; person may hold at most two roles; changing one role frees previous assignment, does not remove other roles. Accepted assignment snapshots whole map; Undo restores prior. Rejection leaves state/history unchanged. Held source-only due named runtime, no actual student allocation or role communication. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

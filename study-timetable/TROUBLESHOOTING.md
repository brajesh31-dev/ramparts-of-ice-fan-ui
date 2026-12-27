# Troubleshooting Study Timetable

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](study-timetable.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Five days times two named periods; reserve chosen slot with selected subject, existing slot rejected and not overwritten. Clicking occupied generated button deletes mapped slot; open buttons disabled. Summary map size/10. Previous error status can remain after successful redraw; no actual scheduling or reservations. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

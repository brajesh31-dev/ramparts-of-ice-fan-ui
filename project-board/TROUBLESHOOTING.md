# Troubleshooting Project Board

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](project-board.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Four fixed fictional tasks in Planned/Working/Finished. Clicking non-finished advances one stage and snapshots all tasks; Finished buttons disabled; Undo restores prior snapshot. Restore resets initial task stages and clears history. No real project assignment or workflow service. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

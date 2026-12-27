# Troubleshooting Study Segments

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](study-segments.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Fixed subject done/max pairs, complete one block of selected subject if below cap, accepted change snapshots data. Rejected full subject no history; Undo restores previous; Reset initial pairs/clears history. Percent rounded from global done/max. No actual curriculum or schedule. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

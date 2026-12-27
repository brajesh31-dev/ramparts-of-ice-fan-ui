# Troubleshooting Activity Poll

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](activity-poll.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Fixed three choices and initial two model votes; Add appends chosen value, duplicates allowed, Undo pops latest incl initial votes, Reset restores two. Tally shows leading category or tie among equal max; if none No votes. No actual poll, identity, fairness, election or voting service. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

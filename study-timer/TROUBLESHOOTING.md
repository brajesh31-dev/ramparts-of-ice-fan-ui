# Troubleshooting Study Timer

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](study-timer.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Sample durations30/60/120 seconds; monotonic deadline while running, Pause stores remaining, reset restarts chosen duration without actual scheduling. Periodic visual tick 50ms continues even paused, readout rounds one decimal. Start and duration disabled while running, Pause disabled idle; zero COMPLETE. Visual only with no audio/notification. New fixture tests deterministic duration/reset, not wall-time timing. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

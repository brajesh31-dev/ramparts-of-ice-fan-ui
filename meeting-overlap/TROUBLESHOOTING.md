# Troubleshooting Meeting Overlap

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](meeting-overlap.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Fixed three fictional time intervals. Start/duration computes strict overlap lo<hi for each interval and prints matching subset with exact shared range, count of overlapping intervals not minutes. Blank start returns unchanged, so prior results may stale. Touching endpoints not conflict. No actual calendars, coordination or scheduling. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

# Troubleshooting Conversation Cards

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](conversation-cards.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Three categories each three fixed neutral questions, category change resets index but preserves favorite Set; Prev/Next disabled boundaries, Favorite toggles exact prompt. Export local text array exists but not exercised. No actual message, responses or audio; music appears only as topic text in original source, not generated here. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

# Troubleshooting Flashcard Review

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](flashcard-review.js) and load order. |
| Property edit has no effect | Dispatch actual wired native event, not assignment only. |
| Unexpected model state | Four fixed educational word cards, Reveal enables Understood/Review later. Understood shifts first into reviewed list; Review later rotates queue to end, no increment. Both hide answer. All reviewed disables reveals/actions; Restart returns original order. Benign vocabulary only, no practical lab instructions. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Existing authorized source illustration excluded from strict package. |

Report revision, browser, width, exact native steps and expected/observed text using benign fictional data only. [Testing](TESTING.md)

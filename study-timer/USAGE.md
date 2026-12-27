# Use Study Timer

Open [the source demo](index.html) from fresh state using only benign invented inputs.

1. select `#duration` with `60` → `#readout` text `60.0`.
2. click `#reset` → `#summary` text `READY / PAUSED`.
3. select `#duration` with `120` → `#readout` text `120.0`.
4. select `#duration` with `30` → `#readout` text `30.0`.

Sample durations30/60/120 seconds; monotonic deadline while running, Pause stores remaining, reset restarts chosen duration without actual scheduling. Periodic visual tick 50ms continues even paused, readout rounds one decimal. Start and duration disabled while running, Pause disabled idle; zero COMPLETE. Visual only with no audio/notification. New fixture tests deterministic duration/reset, not wall-time timing.

No actual booking, assignment, messages, calendar or external action. [Testing](TESTING.md)

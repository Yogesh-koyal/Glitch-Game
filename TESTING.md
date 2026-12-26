# World Tour testing report

The generated standalone game was opened in Microsoft Edge headless on Windows. The title screen was captured at 1440 × 950 and visually inspected.

The browser test page passed 393 checks across all 16 districts and 64 challenges using real DOM buttons. It checked wrong-answer recovery, sequence resets, switches, memory signals, ticket dodges, unique door logic, unlocks, storage writes, hint and pause dialogs, settings navigation, keyboard movement, jumping, the moving gate and pressure plate. Movement between most locks was simulated by setting the player position.

Both CC0 recordings decoded in Edge. Offline Web Audio rendering produced nonzero audio for the synthesized and sampled reaction paths. Physical speakers, touch hardware, fullscreen behavior, a long manual playthrough, Chrome and frame rate were not independently verified.

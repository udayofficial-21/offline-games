# PlayVora 0.5
Open web/index.html directly in a current browser. The same document ships in the Android APK. No external assets, accounts, analytics or network permissions. Use a current Android System WebView. Settings, stats and Number Merge state use localStorage. Clearing data removes them. Other games restart after leaving the game.

[Play on GitHub Pages](https://udayofficial-21.github.io/offline-games/)

Four Drop, Five in Line and Last Crystal support four people taking turns on one device. Each game with a lightbulb has five free hints per local profile. Reaction Duel and Comet Catch rely on timing. Rewarded ads and paid packs are previews only. No payments are collected.

## Game library
Search or filter 21 titles. Two player includes Tic Tac Toe, Reaction Duel, Four Drop, Five in Line and Last Crystal on one phone. Solo games include Snake, Memory Match, Number Merge, Orbit Quest, Slide Nine, Light Switch, Mine Trail, Color Tide, Math Sprint, Echo Tiles, Comet Catch, Number Rush, Vault Code, Word Twist, Mini Sudoku and Peg Jump.

Reset restarts the current round. Orbit Quest and Memory Match start at the current puzzle and advance automatically. For new solo games, Stats counts wins. For new multiplayer games it counts decisive rounds. Number Merge stores the board. The other games save overall statistics or unlocks, not unfinished rounds.

## Campaigns
Open Settings from the gear to change appearance, effects, music and haptics. Orbit Quest and Memory Match generate ongoing puzzles. Board dimensions are capped for mobile use. Snake is endless. Progress is local to each installation. In-progress challenges restart when you leave. Draws in Tic Tac Toe restart immediately in both modes. The match scoreboard lasts for the current session. Reduced motion follows system preferences where supported.

## Development
Run node test.cjs for logic smoke tests with simulated UI elements. They do not test rendering or Android integration.
Run ./build.ps1 on Windows with JAVA_HOME set to a JDK 17+ and ANDROID_HOME pointing to the SDK with platform 35 and Build Tools 36.0.0. The script creates a local preview signing key in out. Keep this key private and use a separate release key for production. Rebuilding with a new key requires a fresh install.

## Device checks before release
Test a fresh launch in airplane mode, navigation and screen insets, swipe gestures, same-device multiplayer, backgrounding Snake and Reaction Duel, audio, and persistence after reopening the app. Verify on small and large screens.


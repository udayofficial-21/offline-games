# PlayVora 0.3
Open web/index.html directly in a current browser. The same document ships in the Android APK. No external assets, accounts, analytics or network permissions. Use a current Android System WebView. Settings, stats and Number Merge state use localStorage. Clearing data removes them. Other games restart after leaving the game.

## Game library
Search or filter 21 titles. Two player includes Tic Tac Toe, Reaction Duel, Four Drop, Five in Line and Last Crystal on one phone. Solo games include Snake, Memory Match, Number Merge, Orbit Quest, Slide Nine, Light Switch, Mine Trail, Color Tide, Math Sprint, Echo Tiles, Comet Catch, Number Rush, Vault Code, Word Twist, Mini Sudoku and Peg Jump.

Reset restarts the current round. Use Levels to replay unlocked challenges. For new solo games, Stats counts wins. For new multiplayer games it counts decisive rounds. Number Merge stores the board. The other games save overall statistics or unlocks, not unfinished rounds.

## Campaigns
The home toolbar selects light, dark or system appearance. The Levels tab tracks 60 seeded Orbit Quest mazes, 20 Memory Match challenges and 20 Snake challenges. Progress is local to each installation. In-progress challenges restart when you leave. Snake and Memory Match also include Free play. Reduced motion follows system preferences where supported.

## Development
Run node test.cjs for logic smoke tests with simulated UI elements. They do not test rendering or Android integration.
Run ./build.ps1 on Windows with JAVA_HOME set to a JDK 17+ and ANDROID_HOME pointing to the SDK with platform 35 and Build Tools 36.0.0. The script creates a local preview signing key in out. Keep this key private and use a separate release key for production. Rebuilding with a new key requires a fresh install.

## Device checks before release
Test a fresh launch in airplane mode, navigation and screen insets, swipe gestures, same-device multiplayer, backgrounding Snake and Reaction Duel, audio, and persistence after reopening the app. Verify on small and large screens.


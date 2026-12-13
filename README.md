# JANKEN (Classic Anime Edition) ✊🖐️✌️

A classic 90s One Piece–inspired cel-shaded anime Rock-Paper-Scissors web game featuring the same 3D perspective hand swing animations (`Rock! Paper! Scissors! SHOOT!`), custom vector cel-shaded hand illustrations, taiko-and-brass Web Audio synthesis, and a Wanted-Poster / pirate ship deck UI.

---

## 🌟 Key Features

1. **Same 3D Perspective Hand Swing Animations**:
   - **Player's Hand**: Anchored at the bottom-right in 3D perspective, swinging diagonally toward center.
   - **1-2-3 Rhythm Windup**: Animated `ROCK!`, `PAPER!`, `SCISSORS!` pumps followed by the forward `SHOOT!` thrust where both hands morph into their chosen moves mid-throw.
   - **Computer's Hand**: Anchored at the top-left in matching 3D perspective.

2. **Cel-Shaded Classic Anime Art Style**:
   - Smooth Bezier SVG hand illustrations with bold black ink outlines, two-tone cel shading, highlights, fingernails, and pirate vs. marine sleeves (`js/sprites.js`).
   - Classic East Blue / Grand Line UI with weathered parchment Wanted-Poster plaques, wooden ship deck 3D floor, painted horizon sky, and vintage cel film grain.

3. **Player-Focused Bounty Scoreboard**:
   - Tracks **Wins** (🏆), **Draws** (🤝), and active **Win Streaks** (🔥) with `localStorage` persistence.

4. **Zero-Dependency Anime Web Audio Engine**:
   - Synthesizes taiko drum thumps, wind whooshes, woodblock clacks, and brass victory fanfares directly via the Web Audio API (`js/audio.js`).

5. **Controls**:
   - Click/tap the move cards (`ROCK`, `PAPER`, `SCISSORS`) or press `[1]`/`[R]`, `[2]`/`[P]`, `[3]`/`[S]`, and `[M]` to mute.

---

## 📂 Project Architecture

```text
MiniProject2.0/
├── index.html         # Main modular web entry point
├── standalone.html    # Self-contained single-file version (CSS + SVG + Audio + JS inlined)
├── manifest.json      # PWA web manifest
├── icon.svg           # Straw-hat emblem app icon
├── css/
│   └── style.css      # Classic 90s anime UI & 3D hand swing keyframes
├── js/
│   ├── sprites.js     # Cel-shaded anime SVG hand generators
│   ├── audio.js       # Web Audio API anime sound synthesizer
│   └── game.js        # State machine, shake choreography & scoreboard
└── README.md          # Project documentation
```

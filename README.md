# The Second Look

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Competition: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

Two pictures. Fifty-four quiet lies. Nothing is wrong at first glance.

The Second Look is a spot-the-difference game across six places painted
procedurally on canvas: a clockmaker's window, a greenhouse in the rain, the
last tram, a baker's shelf at dawn, an observatory desk and a reading room.
Each scene hides 9 differences, and they are small by design: a minute hand
seven minutes fast, a gear with one tooth fewer, VII turned into VIII, an egg
missing from the crate, a scarf stripe, a constellation that gained a star.
Big colour swaps would give the game away, so the lies live in counts, digits,
stripes, patterns and shadows. You have to actually look, then look again.

Found differences get a slim teal ring with a small check badge on both
pictures, narrow enough that the object inside stays visible. Streaks raise
the points per find and climb a chime ladder. Wrong taps shake the frame,
flash a small red cross and cost time. A hint sends a shrinking gold ring to
one hiding place for 75 points, then cools down for 12 seconds. Hovering
raises a magnifying loupe at double size over either picture.

## Modes

- **Classic**: a calm clock per scene, shorter as scenes deepen. Misses cost
  5 seconds.
- **Blitz**: 45 seconds, every find buys 4 more, the frame reddens under 10.
  When time runs out, the ones you missed are circled in amber.
- **Zen**: no clock. Just the two pictures.

Finish a scene to earn up to three stars, based on misses and hints. Stars
are kept in localStorage between visits.

## Controls

- **Mouse**: click a difference in either picture. Hover for the loupe.
- **Arrow keys**: move the ring, mirrored on both pictures.
- **Enter / Space**: mark the spot under the ring.
- **H**: hint. **R**: restart. **P**: pause. **L**: loupe. **M**: mute.
  **Esc**: menu.

## Running it

Static files under `game/`, no build step, no network requests. Serve the
folder with any static HTTP server and open `game/index.html`, or open the
file directly in a desktop browser. All art is drawn in code and all sound is
synthesized with WebAudio, so there are no assets to load.

`main.ts` hands the entry in: it copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`.

## Layout

- `game/src/scene-*.js`: one painter per place, each with its difference list
  (position, radius, label) beside the art that hides them.
- `game/src/paint-kit.js`: shared brushes, clocks to book spines.
- `game/src/effects.js`: slim found rings, hint pulse, loupe, sparks.
- `game/src/hud.js`: counter, timer, menu cards, overlays, button geometry.
- `game/src/main.js`: game state, frame loop, scoring, hint economy.
- `game/src/input.js`, `game/src/audio.js`, `game/src/rng.js`,
  `game/src/scenes.js`: input mapping, synthesized sound, seeded randomness,
  and the scene/mode registry.

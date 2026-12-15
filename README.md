# Double Trouble

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Competition: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

Two pictures. One of them is lying. Miso the cat did it.

Miso has been through five places and rearranged each one: a night
market, a harbor at dawn, a mountain camp, a coral reef and an orbital
greenhouse. Seven to nine things per place are quietly wrong. A lantern
changed colour, a bowl left the stack, the owl blinked, the clownfish
lost a stripe, the planet lost its ring. The lies hide inside patterns,
counts and stripes, so the pictures reward a slow second look.

Found differences get a slim lime ring with a check badge on both
pictures, narrow enough that the object inside stays visible. Finds in
quick succession build a chain multiplier and climb a chime ladder.
Wrong taps shake the frame, flash a red cross and cost five seconds.

The twist is Blink. Hold the Blink button (or the B key) and the right
picture flickers over the left one, five times a second. Anything that
moved jumps. Blink charge is limited and refills a little with every
find, so it is a tool for the last stubborn differences, not a way to
skip the hunt. A hint sends a shrinking gold ring to one hiding place
for 75 points, then cools down for 12 seconds.

## Modes

- **Story**: five places in order, a calm clock that shortens as the
  scenes deepen, up to three stars per place kept between visits.
- **Blitz**: 60 seconds, every find buys 4 more. When time runs out,
  the ones you missed are circled in amber.
- **Zen**: no clock. Just you and the pictures.

## Controls

- **Mouse**: click a difference in either picture.
- **Arrow keys**: move the dashed ring, mirrored on both pictures.
- **Enter / Space**: mark the spot under the ring.
- **Hold B**: Blink. **H**: hint. **P**: pause. **R**: restart.
  **M**: mute. **Esc**: menu.

## Running it

Static files under `game/`, no build step, no network requests. Serve
the folder with any static HTTP server and open `game/index.html` in a
desktop browser. All art is painted in code
on canvas and all sound is synthesized with WebAudio, so there are no
assets to load.

`main.ts` hands the entry in: it copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`.

## Layout

- `game/src/scene-*.js`: one painter per place, each with its difference
  list (position, radius, label) beside the art that hides them.
- `game/src/paint-kit.js`: shared brushes, lanterns to cats.
- `game/src/hud.js`: counter, chain meter, menu cards, overlays.
- `game/src/effects.js`: slim found rings, hint pulse, sparks, confetti.
- `game/src/main.js`: game state, frame loop, Blink, scoring, input.
- `game/src/scenes.js`, `game/src/audio.js`: the scene and mode
  registry, and the synthesized chimes.

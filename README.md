# Twin Harbors

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

Two pictures. A handful of quiet lies. Find every difference.

Twin Harbors is a spot-the-difference game across six hand-painted places:
a lantern-lit harbor at dusk, a night market lane, a rooftop garden, a
robot repair shop, a snowy train platform, and a sunken post office where
fish sort the mail. Every scene is painted procedurally on canvas from
seeded detail (stars, windows, cobblestones, bubbles), so the left and
right pictures match exactly except for the differences planted in them:
a moon that fills in, a cat that slips away, a platform sign that changes
its number, a clam that opens its pearl.

There are 53 differences in total, 8 to 10 per scene, and they get subtler
as you go. Found differences get a teal ring and a check badge on both
pictures, with a burst of sparks and a chime that climbs a scale as your
streak grows. Wrong taps shake the frame, flash a red cross, and cost
time. A hint sends a pulsing ring to one hiding difference, for a price.

## Modes

- **Classic**: a relaxed clock per scene. Wrong taps cost 5 seconds.
- **Blitz**: 40 seconds on the clock, and every find adds 4 more. When
  time runs out, the ones you missed are circled for you.
- **Zen**: no clock at all. Just the two pictures.

Finish a scene to earn up to three stars, based on misses and hints used.
Stars are kept in localStorage between visits.

## Controls

- **Mouse**: click a difference in either picture. Hovering shows a
  magnifying loupe at double size.
- **Arrow keys**: move the keyboard ring (it mirrors on both pictures).
- **Enter / Space**: mark the spot under the ring.
- **H**: hint. **R**: restart the scene. **M**: mute. **Esc**: menu.

## Running it

The game is static files under `game/` with no build step and no network
requests. Serve the folder with any static HTTP server and open
`game/index.html`, or open the file directly in a desktop browser. All art
is drawn in code and all sound is synthesized with WebAudio, so there are
no assets to load.

`main.ts` hands the entry in: it copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`.

## Layout

- `game/src/scene-*.js`: one painter per place, each with its difference
  list (position, radius, label) beside the art that hides them.
- `game/src/paint-kit.js`: shared drawing tools, lanterns to sailboats.
- `game/src/main.js`: game state, frame loop, markers, loupe, particles.
- `game/src/hud.js`: counter, timer, menu, overlays, button geometry.
- `game/src/audio.js`: synthesized chimes, buzzes and arpeggios.
- `game/src/input.js`, `game/src/rng.js`, `game/src/scenes.js`: input
  mapping, seeded randomness, and the scene/mode registry.

# Spot It! Sunshine

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/khaliefk/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Competition: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

Two sunny pictures. Eight, nine, ten things changed. Find them all.

The sun put its sunglasses on and the dog is secretly a cat, but most
changes hide in plain sight: the kite swaps its colours, the parasol
gains two stripes, one apple quietly leaves the tree, the lighthouse
grows extra bands, the snowman scarf stripes itself. Each place is
sneakier than the last: a picnic orchard (Easy, 8 to find), a beach
(Medium, 9), a snowy village at noon (Hard, 10), and a farm in the
morning (Expert, 10). A few loud changes stay loud (a watermelon
becomes a cake, a crab becomes a starfish) so the hunt starts fast
and slows down where it should.

Stuck? Hold the **Sunbeam** button, or hold **S**: the changed picture
flickers against the original under a wash of sunlight, and whatever
blinks is worth a closer look. The beam drains while you hold it,
every find refills it, and an empty beam cools down before it can
shine again.

Found differences get a slim green ring with a check badge on both
pictures, narrow enough that the object inside stays visible. Finds in
quick succession build a chain bonus and climb a chime ladder. Wrong
taps shake the frame, flash a red cross and cost five seconds. A hint
sends a pulsing orange ring to one hiding place for 75 points, then
cools down for 12 seconds.

## Modes

- **Story**: four places in order, a calm clock that shortens as the
  scenes deepen, up to three stars per place kept between visits.
- **Blitz**: 60 seconds, every find buys 4 more. When time runs out,
  the ones you missed are circled in orange.
- **Zen**: no clock. Just you and the pictures.

## Controls

- **Mouse**: click a difference in either picture.
- **Arrow keys**: move the dashed ring, mirrored on both pictures.
- **Enter / Space**: mark the spot under the ring.
- **Hold S** or hold the Sunbeam button: flicker the changed picture.
- **H**: hint. **P**: pause. **R**: restart. **M**: mute. **Esc**: menu.
- **1-4** on the menu: jump straight into a place.

## Running it

Static files under `game/`, no build step, no network requests. Serve
the folder with any static HTTP server and open `game/index.html` in a
desktop browser. All art is painted in code on canvas and all sound is
synthesized with WebAudio, so there are no assets to load.

`main.ts` hands the entry in: it copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`.

## Layout

- `game/src/paint-*.js`: one painter per place, each with its difference
  list (position, radius, label) beside the art that hides them.
- `game/src/brushes.js`: shared big-shape brushes, suns to starfish.
- `game/src/hud.js`: giant counter, menu cards, overlays, button rects.
- `game/src/effects.js`: slim found rings, hint pulse, Sunbeam wash,
  sparks, confetti.
- `game/src/main.js`: game state, timer, scoring, input, frame loop.
- `game/src/scenes.js`, `game/src/audio.js`: scene order and mode rules,
  and the synthesized chimes.

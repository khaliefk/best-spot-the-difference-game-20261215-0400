// The six places of Twin Harbors, in playing order. Difficulty rises with
// the list: later scenes carry more differences, and subtler ones.

import { harborScene } from './scene-harbor.js';
import { marketScene } from './scene-market.js';
import { gardenScene } from './scene-garden.js';
import { workshopScene } from './scene-workshop.js';
import { stationScene } from './scene-station.js';
import { reefScene } from './scene-reef.js';

export const SCENES = [
  harborScene,
  marketScene,
  gardenScene,
  workshopScene,
  stationScene,
  reefScene,
];

export const MODES = [
  {
    id: 'classic',
    name: 'Classic',
    blurb: 'A relaxed clock. Wrong taps cost 5 seconds.',
    timeFor: (scene) => 120 + scene.differences.length * 15,
    bonusPerFind: 0,
    wrongPenaltySeconds: 5,
    hints: 3,
  },
  {
    id: 'blitz',
    name: 'Blitz',
    blurb: '40 seconds. Every find adds 4 more.',
    timeFor: () => 40,
    bonusPerFind: 4,
    wrongPenaltySeconds: 3,
    hints: 2,
  },
  {
    id: 'zen',
    name: 'Zen',
    blurb: 'No clock at all. Just the two pictures.',
    timeFor: () => Infinity,
    bonusPerFind: 0,
    wrongPenaltySeconds: 0,
    hints: 5,
  },
];

export function modeById(id) {
  return MODES.find((mode) => mode.id === id) ?? MODES[0];
}

// Scene and mode registry: order is the difficulty ramp, subtlety rises.
import { clockshop } from './scene-clockshop.js';
import { greenhouse } from './scene-greenhouse.js';
import { tramstop } from './scene-tramstop.js';
import { bakery } from './scene-bakery.js';
import { observatory } from './scene-observatory.js';
import { library } from './scene-library.js';

export const SCENES = [clockshop, greenhouse, tramstop, bakery, observatory, library];
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

export const MODES = {
  classic: { id: 'classic', name: 'Classic', blurb: 'A calm clock per scene. Misses cost 5 seconds.', startTime: (i) => 190 - i * 12, missPenalty: 5, findBonus: 0 },
  blitz: { id: 'blitz', name: 'Blitz', blurb: '45 seconds. Every find buys 4 more. Misses cost 3.', startTime: () => 45, missPenalty: 3, findBonus: 4 },
  zen: { id: 'zen', name: 'Zen', blurb: 'No clock. Just the two pictures.', startTime: () => Infinity, missPenalty: 0, findBonus: 0 },
};
export const MODE_ORDER = ['classic', 'blitz', 'zen'];

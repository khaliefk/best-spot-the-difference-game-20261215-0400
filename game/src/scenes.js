import { paintMarket, marketDiffs } from "./scene-market.js";
import { paintHarbor, harborDiffs } from "./scene-harbor.js";
import { paintCamp, campDiffs } from "./scene-camp.js";
import { paintReef, reefDiffs } from "./scene-reef.js";
import { paintStation, stationDiffs } from "./scene-station.js";

// Five places Miso the cat has rearranged. Difficulty climbs by count
// and by how quietly each difference hides in the pattern around it.
export const SCENES = [
  { id: "market", name: "Night Market", sub: "Miso knocked the bowls over", paint: paintMarket, diffs: marketDiffs, time: 150, accent: "#ff8fa3" },
  { id: "harbor", name: "Harbor at Dawn", sub: "Miso slept on the sail", paint: paintHarbor, diffs: harborDiffs, time: 150, accent: "#ffd166" },
  { id: "camp", name: "Mountain Camp", sub: "Miso ate a marshmallow", paint: paintCamp, diffs: campDiffs, time: 135, accent: "#7bf1d3" },
  { id: "reef", name: "Coral Reef", sub: "Miso chased the clownfish", paint: paintReef, diffs: reefDiffs, time: 135, accent: "#37c8d9" },
  { id: "station", name: "Orbital Greenhouse", sub: "Miso floated through the tomatoes", paint: paintStation, diffs: stationDiffs, time: 120, accent: "#c77dff" },
];

export const MODES = [
  { id: "story", name: "STORY", blurb: "Five places, stars to earn" },
  { id: "blitz", name: "BLITZ", blurb: "60s. Finds buy 4s more" },
  { id: "zen", name: "ZEN", blurb: "No clock, just pictures" },
];

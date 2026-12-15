// Double Trouble hand-in: copy the game and its screenshots to the
// output directory, then let the vendored make.fun library describe
// them in dossier.json. Runs twice in the grader, so the copy order
// is sorted and nothing here reads the clock or the network.
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function copyTree(fromDir: string, toDir: string): number {
  mkdirSync(toDir, { recursive: true });
  let copied = 0;
  for (const name of readdirSync(fromDir).sort()) {
    const from = join(fromDir, name);
    const to = join(toDir, name);
    if (statSync(from).isDirectory()) copied += copyTree(from, to);
    else {
      copyFileSync(from, to);
      copied += 1;
    }
  }
  return copied;
}

for (const part of ["game", "screenshots"]) {
  const source = join(repoRoot, part);
  if (!existsSync(source)) throw new Error(`missing ${part}/ beside main.ts`);
  const count = copyTree(source, join(outputRoot, part));
  console.log(`${part}: ${count} files`);
}

const dossier = buildDossier(outputRoot, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputRoot, "dossier.json"), dossier);
console.log(`dossier.json: ${dossier.length} bytes`);

// Penyerah paket Second Look: memindahkan folder game dan empat tangkapan
// layarnya ke folder keluaran, lalu meminta pustaka vendor menyusun dossier
// yang dibaca juri. Pemeriksaan di bawah sengaja cerewet supaya kegagalan
// ketahuan di sini, bukan sesudah paket terkirim.

import * as berkas from 'node:fs';
import { join as gabung } from 'node:path';
import { fileURLToPath as keJalur } from 'node:url';
import { buildDossier as susunDossier, DossierError as GalatDossier } from './vendor/makefun-game.ts';
import type { DossierCaps as BatasDossier } from './vendor/makefun-game.ts';

const akarPaket = keJalur(new URL('.', import.meta.url));
const tujuanAkhir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const folderGame = gabung(akarPaket, 'game');
const folderTangkapan = gabung(akarPaket, 'screenshots');
const halamanPembuka = gabung(folderGame, 'index.html');

function berhenti(pesan: string): never {
  console.error(`second-look: ${pesan}`);
  process.exit(1);
}

function wajibAda(jalur: string, sebutan: string): berkas.Stats {
  let info: berkas.Stats;
  try {
    info = berkas.statSync(jalur);
  } catch {
    berhenti(`${sebutan} tidak ditemukan di ${jalur}`);
  }
  return info!;
}

const infoPembuka = wajibAda(halamanPembuka, 'game/index.html');
if (!infoPembuka.isFile() || infoPembuka.size === 0) {
  berhenti('game/index.html harus berkas berisi, bukan folder atau berkas kosong');
}

const infoFolderTangkapan = wajibAda(folderTangkapan, 'folder screenshots');
if (!infoFolderTangkapan.isDirectory()) {
  berhenti('screenshots harus berupa folder');
}

const namaTangkapan = berkas
  .readdirSync(folderTangkapan, { withFileTypes: true })
  .filter((entri) => entri.isFile() && /\.(?:png|jpe?g)$/i.test(entri.name))
  .map((entri) => entri.name)
  .sort((a, b) => a.localeCompare(b));

if (namaTangkapan.length !== 4) {
  berhenti(`perlu tepat 4 screenshot, ketemu ${namaTangkapan.length}: ${namaTangkapan.join(', ') || '(tidak ada)'}`);
}

let totalByteTangkapan = 0;
for (const nama of namaTangkapan) {
  const ukuran = berkas.statSync(gabung(folderTangkapan, nama)).size;
  if (ukuran === 0) berhenti(`screenshot ${nama} kosong`);
  totalByteTangkapan += ukuran;
}

berkas.mkdirSync(tujuanAkhir, { recursive: true });
berkas.cpSync(folderGame, gabung(tujuanAkhir, 'game'), { recursive: true });
berkas.cpSync(folderTangkapan, gabung(tujuanAkhir, 'screenshots'), { recursive: true });

// Angka batas ini mengikuti gate bounty: teks dossier, jumlah dan ukuran
// screenshot, serta plafon isi folder game.
const batas: BatasDossier = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

let isiDossier: Uint8Array;
try {
  isiDossier = susunDossier(tujuanAkhir, batas);
} catch (galat) {
  if (galat instanceof GalatDossier) berhenti(`dossier ditolak: ${galat.message}`);
  throw galat;
}
berkas.writeFileSync(gabung(tujuanAkhir, 'dossier.json'), isiDossier!);

const hitungBerkasGame = berkas
  .readdirSync(gabung(tujuanAkhir, 'game'), { recursive: true, withFileTypes: true })
  .filter((entri) => entri.isFile()).length;

console.log(
  [
    `second-look: game/index.html ${infoPembuka.size} byte`,
    `${namaTangkapan.length} screenshot (${namaTangkapan.join(', ')}) total ${totalByteTangkapan} byte`,
    `${hitungBerkasGame} berkas game tersalin ke ${tujuanAkhir}`,
    `dossier.json ${isiDossier!.length} byte`,
  ].join('; '),
);

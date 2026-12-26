// Embervale hand-in program.
//
// Copies the game and its screenshots into the output directory and
// writes dossier.json with the kit's buildDossier, so the judge reads
// exactly the files that were entered. Outside the grader the output
// directory comes from MAKEFUN_OUTPUT_DIR.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The competition's caps: the dossier text stays under 1.5 MiB and
// each of at most four screenshots under 256 KiB.
const CAPS = {
  text_max_bytes: 1536 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000
};

function mustExist(path: string, what: string): void {
  if (!existsSync(path)) {
    throw new Error("Embervale hand-in: missing " + what + " at " + path);
  }
}

function copyTree(from: string, to: string): void {
  cpSync(from, to, { recursive: true, dereference: false });
}

function main(): void {
  const gameDir = join(here, "game");
  const shotsDir = join(here, "screenshots");
  mustExist(join(gameDir, "index.html"), "game/index.html");
  mustExist(shotsDir, "screenshots/");
  const shots = readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(
      "Embervale hand-in: screenshots/ holds " + shots.length +
        " images, the competition wants 3 or 4"
    );
  }

  mkdirSync(outDir, { recursive: true });
  copyTree(gameDir, join(outDir, "game"));
  copyTree(shotsDir, join(outDir, "screenshots"));

  const dossier = buildDossier(here, CAPS);
  writeFileSync(join(outDir, "dossier.json"), dossier);

  console.log(
    "Embervale handed in: game/, screenshots/ and dossier.json (" +
      dossier.length + " bytes) written to " + outDir
  );
}

main();

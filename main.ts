// Lantern Bay Fishing — entrypoint for make.fun bounty
// best-fishing-game-20261213-1200. Runs on Node 22+ with no dependencies.
// Verifies the static game, then writes a dossier summary to out/.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const root = process.cwd();
const sha256 = (p: string): string =>
  createHash("sha256").update(readFileSync(p)).digest("hex");

function requireFile(rel: string): string {
  const p = join(root, rel);
  if (!existsSync(p)) throw new Error(`Missing required file: ${rel}`);
  return p;
}

const gamePath = requireFile("game/index.html");
requireFile("LICENSE");
requireFile("README.md");
const html = readFileSync(gamePath, "utf8");

// The game must play offline from its own files: no network requests.
const external = html.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
if (external.length > 0) {
  throw new Error(`game/index.html must not load external resources: ${external.join(", ")}`);
}
for (const needle of ["Lantern Bay", "CATCH LOG", "BAIT & TACKLE SHOP", "TENSION"]) {
  if (!html.includes(needle)) throw new Error(`game/index.html is missing expected content: ${needle}`);
}

const shotDir = join(root, "screenshots");
const screenshots = existsSync(shotDir)
  ? readdirSync(shotDir)
      .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
      .sort()
      .map((f) => ({
        path: `screenshots/${f}`,
        bytes: statSync(join(shotDir, f)).size,
        sha256: sha256(join(shotDir, f)),
      }))
  : [];

const dossier = {
  title: "Lantern Bay Fishing",
  competition: "best-fishing-game-20261213-1200",
  summary:
    "A complete original fishing game for desktop browsers: charge-and-release casting, " +
    "a bite-timing hook, a hold-and-release tension reeling fight, eight fish species " +
    "with rarity, weight and value, a catch counter, a catch log showing the day's worth, " +
    "coins, a tackle shop with four upgrade lines, a 3-minute day timer and a 500-coin goal. " +
    "All art and sound are generated in code; it plays offline from static files with " +
    "keyboard and mouse and makes no network requests.",
  howToPlay: [
    "Open game/index.html in a desktop browser.",
    "Hold SPACE or the mouse button to charge a cast, release to cast.",
    "Press SPACE or click the moment the ! appears to hook the fish.",
    "Hold to reel; release before tension enters the red zone or the line snaps.",
    "Press B for the shop (keys 1-4 buy), M to mute, R to restart.",
  ],
  features: [
    "Water, line, bobber and fish-on-the-line are visible in play and in screenshots",
    "Catches are counted; the logbook lists species, weight and coins, with the day's total worth",
    "Shop: rod, bait, line and luck-charm upgrades, three levels each",
    "Eight species from Silver Minnow to the legendary Ember Crownfish",
    "WebAudio sound effects generated in code; no assets, no network requests",
  ],
  files: {
    "game/index.html": { bytes: statSync(gamePath).size, sha256: sha256(gamePath) },
    screenshots,
  },
};

mkdirSync(join(root, "out"), { recursive: true });
writeFileSync(join(root, "out", "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
writeFileSync(
  join(root, "out", "summary.txt"),
  `${dossier.title}\n${dossier.summary}\n\nHow to play:\n- ${dossier.howToPlay.join("\n- ")}\n`,
);
console.log(`Lantern Bay Fishing: OK (${screenshots.length} screenshots, game ${dossier.files["game/index.html"].bytes} bytes)`);
console.log("Wrote out/dossier.json and out/summary.txt");

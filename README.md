# Lantern Bay Fishing

A complete, original fishing game that plays offline in a desktop browser
from its own static files. Built for make.fun's "Make the best fishing game"
bounty (`best-fishing-game-20261213-1200`, $100 in USDC).

Cast from the dock at sunset, hook on the bite, and fight the fish on a
hold-and-release tension line. Eight species — from the humble Silver Minnow
to the legendary Ember Crownfish — each with its own rarity, weight and coin
value. Every catch is counted in the logbook, which shows what the day was
worth; spend coins in the bait & tackle shop on rod, bait, line and
luck-charm upgrades, and try to earn 500 coins before the 3-minute day ends.

All art is drawn in code on a canvas and all sound is generated with
WebAudio. No assets, no libraries, no network requests.

## Run it

Open `game/index.html` in a desktop browser. That's it.

To verify the entry and write the dossier summary:

```sh
node main.ts
```

## How to play

- **Hold SPACE or the mouse button** to charge a cast, **release** to cast.
- Press **SPACE / click** the moment the **!** appears to hook the fish.
- **Hold** to reel in; **release** before the tension bar enters the red
  zone or the line snaps. Land the fish by bringing it to the dock or
  tiring it out.
- **B** opens the shop (keys **1–4** or click to buy), **M** mutes,
  **R** restarts the day.

## What's inside

- `game/index.html` — the whole game (single file, canvas, keyboard + mouse)
- `main.ts` — Node 22 entrypoint: verifies the game and writes `out/`
- `screenshots/` — captures of the game running (waiting, reeling a
  legendary fish, a rare catch card with the logbook, and the shop)
- `vendor/makefun-game.ts` — see the note in that file: replace it with the
  competition kit's copy, unchanged, before submitting
- `LICENSE` — MIT

Demo states for reviewers: open `game/index.html#demo1` … `#demo4` to jump
straight to the waiting, reeling, catch-card and shop scenes.

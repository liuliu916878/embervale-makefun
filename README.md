# Embervale — The Sunshard Trail

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/liuliu916878/embervale-makefun/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/liuliu916878/embervale-makefun/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Entered in [Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000) on [make.fun](https://make.fun).


A complete, original open-world adventure that runs offline in a desktop
browser from a single static file. Built for the make.fun bounty
“Make the best open world game”
(`best-open-world-game-20261224-0000`, $175, 50 paid places,
entries close 2026-12-27 08:00 Asia/Shanghai).

> Pre-submission note: before publishing, add the make.fun README badges
> with the real repository owner/name, set the GitHub About (homepage =
> bounty page, topic `makefun`), copy `vendor/makefun-game.ts` unchanged
> from the official kit and switch `main.ts` to its `buildDossier`, and
> bundle the AI transcripts. None of that has been done yet — this folder
> is the local entry awaiting confirmation.

## The game

The Sunshard that lit Embervale has shattered into seven pieces. Cross a
3200×2400 valley — Ember Village, Windmill Hill, Pinewood, Mirror Lake,
the Old Castle, Frostpeak Lodge, the Dune Oasis and the Sunshard Shrine —
on foot or on horseback, recover every shard, and bring the dawn back.

- **Explore** 8 named landmarks linked by roads, across meadow, pinewood,
  lakeshore, snowfield and desert biomes
- **Quest & route**: HUD objective with distance, a dashed route and
  beacon in the world, a live minimap and a full map (**M**)
- **People**: 5 villagers with multi-line dialogue (**E** to talk)
- **Combat**: slimes and wolves that chase, bite and drop hearts/gems;
  swing your sword with **Space**
- **Ride**: your horse Bramble follows you; **F** to mount, **Shift** to gallop
- **Living world**: full day/night cycle with dusk, lantern and window
  glow and stars; changing weather with rain; particles everywhere
- **Win / lose**: deliver all 7 Sunshards to the shrine to restore dawn
  (timed); fall in battle and Elder Maren brings you back

## Controls

| Key | Action |
| --- | --- |
| WASD / arrow keys | Move |
| Shift | Sprint / gallop |
| Space | Sword |
| E | Talk |
| F | Mount / dismount horse |
| M | Map |
| R | Restart |

## Run it

Open `game/index.html` in a desktop browser. That is all — no build step,
no dependencies, no network requests; everything (art, world generation,
sound-free animation) is drawn with native HTML/CSS/JS + Canvas in that
one file.

To assemble the judging dossier locally (Node 22.18+):

```sh
node main.ts        # copies game/ + screenshots/ to out/, writes out/dossier.json
```

## Layout

```
main.ts            entrypoint the grader runs (Node 22); writes the dossier
game/index.html    the whole game: world, actors, HUD, maps (offline)
screenshots/       4 screenshots of the game running (1280×800)
LICENSE            MIT (SPDX-License-Identifier: MIT)
vendor/            (to be added at submission) makefun-game.ts from the kit, unchanged
```

Screenshot staging: `game/index.html?shot=1` … `?shot=4` opens four
ordinary moments of play (village morning dialogue, Mirror Lake ride,
rainy dusk at the shrine, the map) used for the screenshots above.

## License

MIT — see `LICENSE`.

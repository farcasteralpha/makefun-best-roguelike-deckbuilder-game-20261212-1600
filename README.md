# The Gilded Abyss — a roguelike deckbuilder dive

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/farcasteralpha/makefun-best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/farcasteralpha/makefun-best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

You are the last lantern-diver of the brass bell-ship *Vesper*. Descend
**9 fathoms** of branching rooms, build a deck from the drowned, and face
**Mother Kraken** at the bottom of the world.

## The game

- **Combat**: turn-based card play — a hand of 5, **3 energy** a turn, draw /
  discard / exhaust piles, Block, Poison, Vulnerable, Weak and Strength.
- **Enemy intents**: every foe telegraphs its next move (⚔ attack, 🛡 defend,
  ⬆ buff, ☠ poison, 🌀 drain) so each turn is a real decision.
- **The descent map**: branching rooms — combat, elites, rest vents, the
  wreck-merchant's shop, strange events — all paths ending at the boss.
- **Deckbuilding**: draft 1 of 3 cards after every fight (24-card pool,
  rarities, upgrades), thin the deck at the shop, upgrade at rest vents.
- **Relics & tonics**: passive relics from elites, clickable potions, gold,
  HP that carries between rooms, a boss with a huge health bar and intents.
- **Seeded runs**: every run is deterministic per seed; win/lose screens
  start a fresh dive.

## Controls

- **Mouse**: click a card (then click a foe if it needs a target), click map
  rooms, potions and buttons.
- **Keyboard**: `1`–`9` play cards, `Enter`/`Space` ends the turn, `Esc`
  cancels targeting, `R` starts a new run from the end screens.

## Run it

Static files, no build step, no network: serve `game/` with any static
server (or open `game/index.html`) in a desktop browser.

Hand-in program: `node main.ts` copies `game/` + `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library.

Built for the make.fun bounty above. Join make.fun with referral
`e9k2541y`: https://make.fun/?ref=e9k2541y

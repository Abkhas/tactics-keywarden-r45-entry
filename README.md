# KEYWARDEN load=weights: Mother Arch stomps arch 6+3=9>8, span drops 2, Bram takes 3x2+8=14 and 14HP dies unless brace, pull keystone or shift him; 7 courts/84 maps/21 classes/126 skills/252 stars

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-keywarden-r45-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-keywarden-r45-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

You do not only move units — **the arch bears every weight**.
Three exact laws interlock: **load = the sum of weights on a
span** (over its printed limit it cracks and drops its full
height), **pulling the gold keystone drops the span exactly 1
level, controlled** (collapse = 3 x height + rubble), and a
**shot gains +3 per level down** over lower tiles, while fallen
rubble becomes height-1 cover. Six verbs work the same stone:
BRACE, PULL, SHIFT, SHORE, TOPPLE, CLIMB. No dice, no hit%:
every intent is printed exact before you confirm.

The cover decision (map 61 of 84, turn 8): Mother Arch, the
living stone arch, stomps the span Bram stands on. Load
6+3=9 over limit 8: the span drops 2, Bram takes 3x2+8=14.

- **Blind END TURN** — Bram at 14 HP is **DEAD**. Blind
  pressing is negative-EV.
- **1 BRACE** — Osk braces the arch: limit 8+4=12, load
  9/12 holds, Bram safe. Price: Osk strain 9, 18->9, pinned
  for a turn.
- **2 PULL KEYSTONE** — controlled drop 1: Bram 3x1+3=6,
  14->8, and Mother Arch falls with the slab 58->40
  (-18 = 3x2+12). Price: the span is gone, Wren's height
  shot drops 12->6.
- **3 SHIFT WEIGHT** — Wren drags Bram off the span: load
  9-3=6/8 holds. Price: Bram lands in the ram lane, -11
  next turn (14->3), and Wren is spent.

7 courts, 84 maps, 21 classes, 126 skills, 63 relics,
15 bosses, 25 terrains, 252 stars — every count is an array
in `game/src/data.js`, every number on the sheet comes from
`game/src/sim.js` (`pricedOptions()`), node-verified.

## Play

Open `game/index.html` in desktop Chrome (static, offline,
no network). **1/2/3** decide the priced options, **E** ends
the turn blind, **C** codex, **L** campaign ledger, **R**
reset. Mouse clicks the option cards.

MIT licensed. Built for the make.fun turn-based tactics
bounty above.

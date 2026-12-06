# LEXICON REEF

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/anko65126/lexicon-reef/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/anko65126/lexicon-reef/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A 90-second word harvest. Letter tiles drift on a reef; you click them in
order to spell real English words. Every 12 seconds the tide sweeps the
bottom row away — but letters salvaged from that sinking row pay a bonus,
so the best words are always the ones about to disappear.

## How to play

- **Spell:** click letter tiles in order to build a word of 3+ letters.
  Tiles can come from anywhere on the reef. Typing letters picks tiles too
  (deep-row tiles first); Enter harvests, Backspace undoes, Esc clears.
- **Harvest:** real words score by length + letter rarity — Q, Z, J and X
  are worth the most. The word bar turns green and shows the exact price
  (length + letters + salvage) before you commit.
- **The tide:** every 12 seconds the bottom row sinks and a fresh row
  drifts in at the top. Used tiles sink at once and the reef refills.
- **Salvage:** each letter taken from the sinking bottom row earns +15.
- **Streaks:** harvesting again within 6 seconds grows a streak worth
  +10% per link, up to double points.
- One round is 90 seconds; each word can be harvested once per round.
  The end screen ranks your dive from Reef Rookie to Lexicon Legend.

## Run it

No install and no network needed — the game is plain static files.

```sh
node serve.ts
```

Then open the printed address (http://127.0.0.1:8080). Any static file
server pointed at `game/` works just as well.

To produce the make.fun hand-in (game + screenshots + dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/` — the game: `index.html`, `style.css`, and ES modules under
  `game/src/` (`state.js` rules, `render.js` drawing, `input.js` controls,
  `letters.js` scoring, `words.js` the 6,590-word lexicon, `sound.js`
  WebAudio blips, `shots.js` screenshot staging, `main.js` the loop).
- `tools/gen_words.py` — regenerates `game/src/words.js` from a curated
  base list with regular morphological expansions.
- `screenshots/` — the three dossier screenshots (title, mid-round, end).
- `main.ts` / `vendor/makefun-game.ts` — the hand-in program and the
  make.fun dossier library it uses.

Built for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
Join make.fun here: https://make.fun/?ref=m2a7shmr&campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

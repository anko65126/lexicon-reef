// The rules of LEXICON REEF, kept free of the DOM so they can be tested
// headless: the reef grid, tile selection, harvesting, the sinking tide,
// and the 90-second clock.

import { WORDS, WORD_SET, PREFIX_SET } from "./words.js";
import { applyStreak, drawLetter, isVowel, makeRng, priceWord } from "./letters.js";

export const COLS = 8;
export const ROWS = 5;
export const ROUND_SECONDS = 90;
export const TIDE_SECONDS = 12;
export const MIN_WORD = 3;
/** Harvest again within this many seconds to keep a streak alive. */
export const STREAK_WINDOW = 6;
const MIN_VOWELS = 11;

let nextTileId = 1;

function makeTile(rng) {
  return { id: nextTileId++, letter: drawLetter(rng) };
}

function makeRow(rng) {
  return Array.from({ length: COLS }, () => makeTile(rng));
}

/** A fresh reef state. `seed` makes the board replayable (used by shots). */
export function createGame(seed = Date.now()) {
  const rng = makeRng(seed);
  const game = {
    rng,
    grid: Array.from({ length: ROWS }, () => makeRow(rng)),
    selection: [],
    score: 0,
    found: [],
    usedWords: new Set(),
    best: null,
    timeLeft: ROUND_SECONDS,
    tideIn: TIDE_SECONDS,
    phase: "title",
    message: null,
    streak: 0,
    lastHarvestAt: -Infinity,
  };
  keepVowels(game);
  return game;
}

/** Start (or restart) a round on a fresh reef. */
export function startRound(game, seed = Date.now()) {
  const fresh = createGame(seed);
  Object.assign(game, fresh, { phase: "playing" });
  return game;
}

/** The tile with this id, or null. */
export function tileById(game, id) {
  for (const row of game.grid) {
    for (const tile of row) if (tile.id === id) return tile;
  }
  return null;
}

/** Row index of a tile (0 is the top, ROWS-1 is the sinking row). */
export function rowOfTile(game, id) {
  for (let r = 0; r < game.grid.length; r += 1) {
    if (game.grid[r].some((tile) => tile.id === id)) return r;
  }
  return -1;
}

/** True when a tile sits in the sinking bottom row. */
export function isDeep(game, id) {
  return rowOfTile(game, id) === ROWS - 1;
}

/** The word the current selection spells. */
export function currentWord(game) {
  return game.selection
    .map((id) => tileById(game, id)?.letter ?? "")
    .join("");
}

/** How many selected letters come from the sinking row. */
export function deepSelectedCount(game) {
  return game.selection.filter((id) => isDeep(game, id)).length;
}

/**
 * What the current selection amounts to: empty, too short, a promising
 * prefix, a harvestable word (with its price), an already-harvested word,
 * or not a word at all.
 */
export function selectionStatus(game) {
  const word = currentWord(game);
  if (word.length === 0) return { kind: "empty", word };
  if (word.length < MIN_WORD) return { kind: "short", word };
  const lower = word.toLowerCase();
  if (game.usedWords.has(word)) return { kind: "used", word };
  if (WORD_SET.has(lower)) {
    const base = priceWord(word, deepSelectedCount(game));
    return { kind: "valid", word, price: applyStreak(base, prospectiveStreak(game)) };
  }
  if (PREFIX_SET.has(lower)) return { kind: "prefix", word };
  return { kind: "invalid", word };
}

/** Seconds of round time already spent. */
function elapsed(game) {
  return ROUND_SECONDS - game.timeLeft;
}

/** The streak a harvest right now would reach (1 when the chain is cold). */
export function prospectiveStreak(game) {
  return elapsed(game) - game.lastHarvestAt <= STREAK_WINDOW ? game.streak + 1 : 1;
}

/** Click a tile: select it, or drop it from the selection if already picked. */
export function toggleTile(game, id) {
  if (game.phase !== "playing") return;
  const at = game.selection.indexOf(id);
  if (at >= 0) game.selection.splice(at, 1);
  else if (tileById(game, id)) game.selection.push(id);
}

/**
 * Keyboard pick: choose a tile carrying `letter`, preferring the sinking
 * row so typed words salvage deep letters first. Returns the tile id.
 */
export function pickLetter(game, letter) {
  if (game.phase !== "playing") return null;
  let fallback = null;
  for (let r = ROWS - 1; r >= 0; r -= 1) {
    for (const tile of game.grid[r]) {
      if (tile.letter === letter && !game.selection.includes(tile.id)) {
        if (r === ROWS - 1) {
          game.selection.push(tile.id);
          return tile.id;
        }
        if (fallback === null) fallback = tile.id;
      }
    }
  }
  if (fallback !== null) game.selection.push(fallback);
  return fallback;
}

/** Remove the last picked tile. */
export function undoPick(game) {
  game.selection.pop();
}

/** Drop the whole selection. */
export function clearSelection(game) {
  game.selection = [];
}

/**
 * Harvest the current selection. On success the tiles sink, the reef
 * refills, and the result carries the word and its price breakdown.
 * On failure the selection stays, so the player can fix the word.
 */
export function harvest(game) {
  if (game.phase !== "playing") return { ok: false, reason: "phase" };
  const status = selectionStatus(game);
  if (status.kind === "empty" || status.kind === "short") {
    return { ok: false, reason: "short", word: status.word };
  }
  if (status.kind === "used") return { ok: false, reason: "used", word: status.word };
  if (status.kind !== "valid") return { ok: false, reason: "invalid", word: status.word };

  const { word, price } = status;
  const sunkIds = [...game.selection];
  game.streak = prospectiveStreak(game);
  game.lastHarvestAt = elapsed(game);
  game.score += price.total;
  game.found.push({ word, points: price.total });
  game.usedWords.add(word);
  if (game.best === null || price.total > game.best.points) {
    game.best = { word, points: price.total };
  }
  sinkTiles(game, sunkIds);
  game.selection = [];
  return { ok: true, word, price, sunkIds };
}

/** Remove tiles; each column's survivors fall and fresh letters drift in. */
export function sinkTiles(game, ids) {
  const gone = new Set(ids);
  for (let c = 0; c < COLS; c += 1) {
    const survivors = [];
    for (let r = 0; r < ROWS; r += 1) {
      const tile = game.grid[r][c];
      if (!gone.has(tile.id)) survivors.push(tile);
    }
    while (survivors.length < ROWS) survivors.unshift(makeTile(game.rng));
    for (let r = 0; r < ROWS; r += 1) game.grid[r][c] = survivors[r];
  }
  keepVowels(game);
}

/** The tide: the bottom row sinks away and a fresh row drifts in on top. */
export function applyTide(game) {
  const sunk = game.grid[ROWS - 1].map((tile) => tile.id);
  game.grid.pop();
  game.grid.unshift(makeRow(game.rng));
  game.selection = game.selection.filter((id) => !sunk.includes(id));
  keepVowels(game);
  return sunk;
}

/** Guarantee a playable vowel supply by re-lettering spare consonants. */
function keepVowels(game) {
  let vowels = 0;
  const spare = [];
  for (const row of game.grid) {
    for (const tile of row) {
      if (isVowel(tile.letter)) vowels += 1;
      else if (!game.selection.includes(tile.id)) spare.push(tile);
    }
  }
  while (vowels < MIN_VOWELS && spare.length > 0) {
    const tile = spare.splice(Math.floor(game.rng() * spare.length), 1)[0];
    tile.letter = "AEIOU"[Math.floor(game.rng() * 5)];
    vowels += 1;
  }
}

/**
 * Advance the clock by dt seconds. Returns what happened: a tide swept,
 * the round ended, or neither.
 */
export function tick(game, dt) {
  const events = { tide: false, over: false, sunkIds: [] };
  if (game.phase !== "playing") return events;
  game.timeLeft -= dt;
  game.tideIn -= dt;
  if (elapsed(game) - game.lastHarvestAt > STREAK_WINDOW) game.streak = 0;
  if (game.tideIn <= 0) {
    events.sunkIds = applyTide(game);
    events.tide = true;
    game.tideIn += TIDE_SECONDS;
  }
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.phase = "over";
    events.over = true;
  }
  return events;
}

/**
 * Every word the reef currently offers, best price first (used to stage
 * screenshots with real play): lexicon words whose letters the board can
 * supply, priced with deep-row salvage preferred.
 */
export function fittingWords(game) {
  const tilesByLetter = new Map();
  for (let r = 0; r < ROWS; r += 1) {
    for (const tile of game.grid[r]) {
      if (!tilesByLetter.has(tile.letter)) tilesByLetter.set(tile.letter, []);
      tilesByLetter.get(tile.letter).push({ id: tile.id, deep: r === ROWS - 1 });
    }
  }
  for (const list of tilesByLetter.values()) list.sort((a, b) => Number(b.deep) - Number(a.deep));

  const fits = [];
  for (const word of WORDS) {
    const upper = word.toUpperCase();
    if (game.usedWords.has(upper)) continue;
    const need = new Map();
    for (const letter of upper) need.set(letter, (need.get(letter) ?? 0) + 1);
    let ok = true;
    let deep = 0;
    const ids = [];
    for (const [letter, count] of need) {
      const have = tilesByLetter.get(letter) ?? [];
      if (have.length < count) { ok = false; break; }
      for (let i = 0; i < count; i += 1) {
        ids.push(have[i].id);
        if (have[i].deep) deep += 1;
      }
    }
    if (ok) fits.push({ word: upper, ids, price: priceWord(upper, deep) });
  }
  fits.sort((a, b) => b.price.total - a.price.total);
  return fits;
}

/** The single best word the reef offers right now, or null. */
export function bestAvailableWord(game) {
  return fittingWords(game)[0] ?? null;
}

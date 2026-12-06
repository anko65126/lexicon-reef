// Screenshot scenes behind ?shot=start|play|end&seed=N. Each scene plays
// the real rules forward from a seeded reef with a human-paced autopilot
// (it spots good words, not always the perfect one, and pauses to think),
// so every screenshot is a frame a real round produced.

import { fittingWords, harvest, startRound, tick, tileById } from "./state.js";

/** Read the shot name and seed from the page URL, if present. */
export function shotParams() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get("shot");
  if (!shot) return null;
  const seed = Number(params.get("seed") ?? "7");
  return { shot, seed: Number.isFinite(seed) ? seed : 7 };
}

/** Order tile ids so they spell `word` left to right. */
function orderForWord(game, word, ids) {
  const pool = new Map();
  for (const id of ids) {
    const letter = tileById(game, id)?.letter;
    if (!pool.has(letter)) pool.set(letter, []);
    pool.get(letter).push(id);
  }
  return [...word].map((letter) => pool.get(letter).shift());
}

/**
 * The autopilot's pick: a good word a person might spot — biased toward
 * the better-paying fits, but rarely the single perfect one.
 */
function humanPick(game) {
  const fits = fittingWords(game).filter((fit) => fit.word.length <= 7);
  if (fits.length === 0) return null;
  const shortlist = fits.slice(0, 18);
  const index = Math.floor(Math.pow(game.rng(), 1.35) * shortlist.length);
  return shortlist[Math.min(index, shortlist.length - 1)];
}

/** Harvest the autopilot's pick; returns the harvest result or null. */
function harvestPick(game) {
  const pick = humanPick(game);
  if (!pick) return null;
  game.selection = orderForWord(game, pick.word, pick.ids);
  const result = harvest(game);
  return result.ok ? result : null;
}

/** Advance the round clock in small steps, tides and all. */
function advance(game, seconds) {
  let left = seconds;
  while (left > 0 && game.phase === "playing") {
    const step = Math.min(0.5, left);
    tick(game, step);
    left -= step;
  }
}

/** A human pause between harvests: usually brisk, sometimes a long think. */
function thinkTime(game) {
  return game.rng() < 0.22 ? 7 + game.rng() * 3 : 3.2 + game.rng() * 2.6;
}

/**
 * Stage a scene on `game` and return the feedback line to show with it.
 * Unknown names stage the title scene.
 */
export function stageShot(game, name, seed) {
  if (name === "play") {
    startRound(game, seed);
    let last = null;
    for (let i = 0; i < 4; i += 1) {
      last = harvestPick(game) ?? last;
      advance(game, thinkTime(game));
    }
    advance(game, 18);
    const next = humanPick(game);
    if (next) game.selection = orderForWord(game, next.word, next.ids);
    game.tideIn = 2.4;
    return {
      text: last
        ? `${last.word} harvested for ${last.price.total}. The bottom row is about to sink — salvage it!`
        : "The bottom row is about to sink — salvage it!",
      kind: "good",
    };
  }
  if (name === "end") {
    startRound(game, seed);
    let guard = 0;
    while (game.phase === "playing" && guard < 200) {
      guard += 1;
      if (!harvestPick(game)) advance(game, 1);
      else advance(game, thinkTime(game));
    }
    return { text: "", kind: "info" };
  }
  return { text: "", kind: "info" };
}

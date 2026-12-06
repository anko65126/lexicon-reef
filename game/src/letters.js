// Letters of the reef: how often each letter drifts in, what it is worth,
// and how a harvested word is priced.

/** Rarity value of each letter, shown in the corner of every tile. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

/**
 * The drift bag: rough English letter frequency, tuned so a 40-tile reef
 * almost always holds a few harvestable words while rare letters stay rare.
 */
const DRIFT_BAG =
  "EEEEEEEEEEEE" + "AAAAAAAAA" + "IIIIIIII" + "OOOOOOOO" + "NNNNNN" +
  "RRRRRR" + "TTTTTT" + "LLLL" + "SSSS" + "UUUU" + "DDDD" + "GGG" +
  "BB" + "CC" + "MM" + "PP" + "FF" + "HH" + "VV" + "WW" + "YY" +
  "K" + "J" + "X" + "Q" + "Z";

const VOWELS = "AEIOU";

/** Points a word earns for its length alone, before letter values. */
const LENGTH_POINTS = { 3: 20, 4: 35, 5: 55, 6: 80, 7: 110, 8: 150 };

/** Bonus for each letter salvaged from the sinking bottom row. */
export const SALVAGE_BONUS = 15;

/** A small deterministic random source, so seeded rounds replay exactly. */
export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Draw one letter from the drift bag. */
export function drawLetter(rng) {
  return DRIFT_BAG[Math.floor(rng() * DRIFT_BAG.length)];
}

/** True when the letter is a vowel (the reef guarantees a vowel supply). */
export function isVowel(letter) {
  return VOWELS.includes(letter);
}

/**
 * Price a word: length points + twice the letter values + salvage for every
 * letter that came from the sinking row. Returns the total and its parts,
 * so the game can show the player exactly where the points came from.
 */
export function priceWord(word, deepCount) {
  const lengthPoints = LENGTH_POINTS[word.length] ?? 200;
  let letterPoints = 0;
  for (const letter of word) letterPoints += LETTER_VALUES[letter] ?? 0;
  letterPoints *= 2;
  const salvage = deepCount * SALVAGE_BONUS;
  return {
    total: lengthPoints + letterPoints + salvage,
    lengthPoints,
    letterPoints,
    salvage,
  };
}

/** The rank a final score earns, from first dive to legend. */
export function rankForScore(score) {
  if (score >= 1600) return "Lexicon Legend";
  if (score >= 1150) return "Coral Sage";
  if (score >= 800) return "Tide Rider";
  if (score >= 500) return "Reef Ranger";
  if (score >= 280) return "Pearl Diver";
  return "Reef Rookie";
}

/**
 * The streak multiplier: harvesting again within a few seconds of the
 * previous word builds a streak, and each link pays +10%, up to double.
 * A streak of 1 (a lone harvest) pays the plain price.
 */
export function streakMultiplier(streak) {
  return 1 + 0.1 * Math.min(Math.max(streak - 1, 0), 10);
}

/** Apply a streak multiplier to a priced word, keeping the breakdown. */
export function applyStreak(price, streak) {
  const multiplier = streakMultiplier(streak);
  const total = Math.round(price.total * multiplier);
  return { ...price, total, streakBonus: total - price.total, multiplier };
}

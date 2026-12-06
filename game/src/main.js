// LEXICON REEF — boot and game loop. Wires the pure rules (state.js) to
// the page (render.js, input.js), runs the clock, and turns rule outcomes
// into feedback and sound.

import {
  clearSelection, createGame, harvest, pickLetter, selectionStatus,
  startRound, tick, toggleTile, undoPick,
} from "./state.js";
import { buildTiles, grabElements, markSinking, render, setFeedback, shakeWord } from "./render.js";
import { wireInput } from "./input.js";
import { endSound, harvestSound, pickSound, refuseSound, tideSound } from "./sound.js";
import { shotParams, stageShot } from "./shots.js";

const els = grabElements();
const tiles = buildTiles(els);
const previousIds = new Array(tiles.length).fill(undefined);

const shot = shotParams();
const game = createGame(shot ? shot.seed : Date.now());
let sinking = false;

function draw() {
  render(game, els, tiles, previousIds);
}

function priceLine(price) {
  const parts = [`length ${price.lengthPoints}`, `letters ${price.letterPoints}`];
  if (price.salvage > 0) parts.push(`salvage ${price.salvage}`);
  if (price.streakBonus > 0) parts.push(`streak ×${price.multiplier.toFixed(1)}`);
  return parts.join(" + ");
}

function submitWord() {
  if (sinking || game.phase !== "playing") return;
  const status = selectionStatus(game);
  if (status.kind !== "valid") {
    shakeWord(els);
    refuseSound();
    if (status.kind === "short") {
      setFeedback(els, "Words need at least 3 letters.", "bad");
    } else if (status.kind === "used") {
      setFeedback(els, `${status.word} was already harvested this round.`, "bad");
    } else if (status.word.length > 0) {
      setFeedback(els, `${status.word} is not in the reef lexicon. The letters stay — fix the word or clear it.`, "bad");
    }
    return;
  }
  sinking = true;
  markSinking(tiles, game.selection);
  window.setTimeout(() => {
    const result = harvest(game);
    sinking = false;
    if (result.ok) {
      harvestSound(result.price.total);
      setFeedback(els, `${result.word} +${result.price.total} — ${priceLine(result.price)}`, "good");
    }
    draw();
  }, 280);
}

wireInput(els, {
  onTile(id) {
    if (sinking) return;
    toggleTile(game, id);
    pickSound();
    draw();
  },
  onLetter(letter) {
    if (sinking || game.phase !== "playing") return;
    const picked = pickLetter(game, letter);
    if (picked === null) {
      setFeedback(els, `No ${letter} left on the reef.`, "info");
    } else {
      pickSound();
    }
    draw();
  },
  onSubmit: submitWord,
  onUndo() {
    if (sinking) return;
    undoPick(game);
    draw();
  },
  onClear() {
    if (sinking) return;
    clearSelection(game);
    draw();
  },
  onStart() {
    startRound(game);
    setFeedback(els, "The tide is coming — harvest deep letters for salvage!", "info");
    draw();
  },
});

if (shot) {
  const staged = stageShot(game, shot.shot, shot.seed);
  draw();
  if (staged.text) setFeedback(els, staged.text, staged.kind);
} else {
  draw();
  window.setInterval(() => {
    const events = tick(game, 0.1);
    if (events.tide) {
      tideSound();
      setFeedback(els, "The tide swept the bottom row — a fresh row drifted in.", "info");
    }
    if (events.over) {
      endSound();
      setFeedback(els, "", "info");
    }
    if (game.phase === "playing" || events.over) draw();
  }, 100);
}

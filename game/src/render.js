// Drawing the reef: tiles, meters, the word bar, score panels and the
// title / end overlays. Everything here reads game state and writes DOM;
// no rule lives in this file.

import { COLS, ROWS, ROUND_SECONDS, TIDE_SECONDS, selectionStatus } from "./state.js";
import { LETTER_VALUES, rankForScore } from "./letters.js";

const WARNING_SECONDS = 3;

/** Collect the page elements the renderer drives. */
export function grabElements() {
  const byId = (id) => document.getElementById(id);
  return {
    grid: byId("grid"),
    timeFill: byId("time-fill"),
    timeText: byId("time-text"),
    tideFill: byId("tide-fill"),
    tideText: byId("tide-text"),
    currentWord: byId("current-word"),
    wordWorth: byId("word-worth"),
    feedback: byId("feedback"),
    submitBtn: byId("submit-btn"),
    undoBtn: byId("undo-btn"),
    clearBtn: byId("clear-btn"),
    startBtn: byId("start-btn"),
    againBtn: byId("again-btn"),
    titleOverlay: byId("title-overlay"),
    endOverlay: byId("end-overlay"),
    score: byId("score"),
    wordCount: byId("word-count"),
    bestWord: byId("best-word"),
    foundList: byId("found-list"),
    endScore: byId("end-score"),
    endRank: byId("end-rank"),
    endBest: byId("end-best"),
    endWords: byId("end-words"),
  };
}

/** Build the 40 tile buttons once; renders then only update their faces. */
export function buildTiles(els) {
  const tiles = [];
  for (let i = 0; i < COLS * ROWS; i += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile";
    btn.innerHTML = '<span class="order"></span><span class="face"></span><span class="value"></span>';
    els.grid.appendChild(btn);
    tiles.push(btn);
  }
  return tiles;
}

function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

/** Paint the whole board from game state. */
export function render(game, els, tiles, previousIds) {
  const orderOf = new Map(game.selection.map((id, i) => [id, i + 1]));
  const warning = game.phase === "playing" && game.tideIn <= WARNING_SECONDS;

  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      const index = r * COLS + c;
      const tile = game.grid[r][c];
      const btn = tiles[index];
      btn.dataset.id = String(tile.id);
      btn.querySelector(".face").textContent = tile.letter;
      btn.querySelector(".value").textContent = String(LETTER_VALUES[tile.letter]);
      btn.querySelector(".order").textContent = String(orderOf.get(tile.id) ?? "");
      btn.setAttribute("aria-label", `letter ${tile.letter}`);
      btn.classList.toggle("selected", orderOf.has(tile.id));
      btn.classList.toggle("deep", r === ROWS - 1);
      btn.classList.toggle("warning", warning && r === ROWS - 1);
      btn.classList.remove("sinking");
      if (previousIds && previousIds[index] !== undefined && previousIds[index] !== tile.id) {
        btn.classList.remove("arriving");
        void btn.offsetWidth;
        btn.classList.add("arriving");
      }
      if (previousIds) previousIds[index] = tile.id;
    }
  }

  const status = selectionStatus(game);
  if (status.word.length === 0) {
    els.currentWord.innerHTML = '<span class="placeholder">Click letters to spell a word</span>';
    els.currentWord.className = "current-word";
    els.wordWorth.textContent = "";
  } else {
    els.currentWord.textContent = status.word;
    els.currentWord.className = "current-word" +
      (status.kind === "valid" ? " valid" : status.kind === "prefix" ? " prefix" : "");
    if (status.kind === "valid") {
      const p = status.price;
      const parts = [`length ${p.lengthPoints}`, `letters ${p.letterPoints}`];
      if (p.salvage > 0) parts.push(`salvage ${p.salvage}`);
      if (p.streakBonus > 0) parts.push(`streak ×${p.multiplier.toFixed(1)}`);
      els.wordWorth.innerHTML = `${p.total} pts<span class="worth-break">${parts.join(" + ")}</span>`;
    } else if (status.kind === "prefix") {
      els.wordWorth.textContent = "keep going…";
    } else if (status.kind === "used") {
      els.wordWorth.textContent = "already harvested";
    } else if (status.kind === "short") {
      els.wordWorth.textContent = "3+ letters";
    } else {
      els.wordWorth.textContent = "not a word yet";
    }
  }

  els.timeFill.style.width = `${(game.timeLeft / ROUND_SECONDS) * 100}%`;
  els.timeFill.classList.toggle("low", game.timeLeft <= 10 && game.phase === "playing");
  els.timeText.textContent = formatClock(game.timeLeft);
  els.tideFill.style.width = `${(game.tideIn / TIDE_SECONDS) * 100}%`;
  els.tideText.textContent = `${Math.max(0, Math.ceil(game.tideIn))}s`;

  els.score.textContent = String(game.score);
  els.wordCount.textContent = String(game.found.length);
  els.bestWord.textContent = game.best ? `${game.best.word} · ${game.best.points}` : "—";
  els.submitBtn.disabled = game.phase !== "playing" || game.selection.length === 0;

  if (game.found.length === 0) {
    els.foundList.innerHTML = '<li class="found-empty">No words yet. The reef is full of them.</li>';
  } else {
    els.foundList.innerHTML = game.found
      .map((entry) => {
        const isBest = game.best && entry.word === game.best.word && entry.points === game.best.points;
        return `<li class="${isBest ? "best" : ""}"><span>${entry.word}</span><span class="pts">${entry.points}</span></li>`;
      })
      .join("");
  }

  els.titleOverlay.classList.toggle("hidden", game.phase !== "title");
  els.endOverlay.classList.toggle("hidden", game.phase !== "over");
  if (game.phase === "over") {
    els.endScore.textContent = String(game.score);
    els.endRank.textContent = rankForScore(game.score);
    els.endBest.textContent = game.best
      ? `Best harvest: ${game.best.word} for ${game.best.points} points.`
      : "No words harvested this dive.";
    const top = [...game.found].sort((a, b) => b.points - a.points).slice(0, 10);
    els.endWords.textContent = game.found.length === 0
      ? "The reef kept its secrets. Dive again and take them."
      : `${game.found.length} words harvested — top: ` +
        top.map((entry) => `${entry.word} ${entry.points}`).join(" · ");
  }
}

/** Show a one-line verdict under the word bar. */
export function setFeedback(els, text, kind = "info") {
  els.feedback.textContent = text;
  els.feedback.className = `feedback ${kind}`;
}

/** Play the sink animation on tiles about to be harvested. */
export function markSinking(tiles, ids) {
  const wanted = new Set(ids.map(String));
  for (const btn of tiles) {
    if (wanted.has(btn.dataset.id)) btn.classList.add("sinking");
  }
}

/** Shake the word bar after a refused harvest. */
export function shakeWord(els) {
  els.currentWord.classList.remove("shake");
  void els.currentWord.offsetWidth;
  els.currentWord.classList.add("shake");
}

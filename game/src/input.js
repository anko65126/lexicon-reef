// Player input: tile clicks, the three word buttons, the start buttons,
// and the keyboard (type letters to pick tiles, Enter to harvest).

/** Wire every control to the handlers main.js supplies. */
export function wireInput(els, handlers) {
  els.grid.addEventListener("click", (event) => {
    const btn = event.target.closest(".tile");
    if (!btn || btn.dataset.id === undefined) return;
    handlers.onTile(Number(btn.dataset.id));
  });

  els.submitBtn.addEventListener("click", () => handlers.onSubmit());
  els.undoBtn.addEventListener("click", () => handlers.onUndo());
  els.clearBtn.addEventListener("click", () => handlers.onClear());
  els.startBtn.addEventListener("click", () => handlers.onStart());
  els.againBtn.addEventListener("click", () => handlers.onStart());

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Enter") {
      event.preventDefault();
      handlers.onSubmit();
    } else if (event.key === "Backspace") {
      event.preventDefault();
      handlers.onUndo();
    } else if (event.key === "Escape") {
      handlers.onClear();
    } else if (/^[a-zA-Z]$/.test(event.key)) {
      handlers.onLetter(event.key.toUpperCase());
    }
  });
}

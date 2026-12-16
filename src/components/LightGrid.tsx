import { useRef, useState } from "react";
import { Gamepad2, Lightbulb, LightbulbOff, RotateCcw, X } from "lucide-react";

// Each puzzle starts a few reversible moves from an all-lit board.
const puzzles = [
  [0, 8],
  [1, 4, 6],
  [0, 2, 6, 8],
  [2, 3, 4, 8],
  [0, 1, 5, 6, 7],
];
const cells = Array.from({ length: 9 }, (_, i) => i);
function adjacent(a: number, b: number) {
  return (
    Math.abs((a % 3) - (b % 3)) +
      Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) <=
    1
  );
}

export function LightGrid() {
  const dialog = useRef<HTMLDialogElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const [level, setLevel] = useState(0);
  const [remaining, setRemaining] = useState(puzzles[0]);
  const [moves, setMoves] = useState(0);
  const [hint, setHint] = useState(false);
  const won = remaining.length === 0;
  const last = level === puzzles.length - 1;

  function load(index: number) {
    setLevel(index);
    setRemaining(puzzles[index]);
    setMoves(0);
    setHint(false);
    first.current?.focus();
  }
  function toggle(i: number) {
    if (won) return;
    // Tapping twice cancels out, so the remaining moves also supply valid hints.
    setRemaining(
      remaining.includes(i)
        ? remaining.filter((n) => n !== i)
        : [...remaining, i],
    );
    setMoves(moves + 1);
    setHint(false);
  }

  return (
    <div className="game-break">
      <button
        className="play-note"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          first.current?.focus();
        }}
      >
        <Gamepad2 />
        Play Light Grid
      </button>
      <dialog
        ref={dialog}
        className="light-grid"
        aria-labelledby="game-title"
        aria-describedby="game-info"
      >
        <div className="game-header">
          <h2 id="game-title">
            Light Grid<span>.</span>
          </h2>
          <button
            aria-label="Close game"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <p id="game-info">
          Light all nine bulbs. Tap a bulb to switch it and its neighbors above,
          below, left and right.
        </p>
        <div className="score">
          <span>
            Level{" "}
            <b>
              {level + 1} / {puzzles.length}
            </b>
          </span>
          <span>
            Moves <b>{moves}</b>
          </span>
        </div>
        <div className="bulbs">
          {cells.map((i) => {
            const lit =
              remaining.filter((n) => adjacent(i, n)).length % 2 === 0;
            const marked = hint && remaining[0] === i;
            return (
              <button
                key={i}
                ref={i === 0 ? first : undefined}
                aria-label={`Bulb ${i + 1}`}
                aria-pressed={lit}
                aria-disabled={won}
                className={marked ? "hint" : ""}
                onClick={() => toggle(i)}
              >
                {lit ? <Lightbulb /> : <LightbulbOff />}
              </button>
            );
          })}
        </div>
        <div className="game-controls">
          <button onClick={() => load(level)}>
            <RotateCcw />
            Reset
          </button>
          <span role="status">
            {won
              ? last
                ? "All solved!"
                : "Solved!"
              : hint
                ? `Tap bulb ${remaining[0] + 1}`
                : ""}
          </span>
          {won ? (
            <button className="pill" onClick={() => load(last ? 0 : level + 1)}>
              {last ? "Play again" : "Next level"}
            </button>
          ) : (
            <button onClick={() => setHint(true)}>Hint</button>
          )}
        </div>
      </dialog>
    </div>
  );
}

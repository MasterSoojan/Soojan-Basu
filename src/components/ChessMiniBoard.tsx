import { useState } from "react";

type PieceCode =
  | "wK"
  | "wQ"
  | "wR"
  | "wB"
  | "bK"
  | "bB"
  | "bP";

type ChessPuzzle = {
  id: string;
  title: string;
  hint: string;
  solutionFrom: string;
  solutionTo: string;
  solutionNotation: string;
  pieces: Record<string, PieceCode>;
};

const pieceGlyphs: Record<PieceCode, { symbol: string; label: string; white: boolean }> = {
  wK: { symbol: "♔", label: "White King", white: true },
  wQ: { symbol: "♕", label: "White Queen", white: true },
  wR: { symbol: "♖", label: "White Rook", white: true },
  wB: { symbol: "♗", label: "White Bishop", white: true },
  bK: { symbol: "♚", label: "Black King", white: false },
  bB: { symbol: "♝", label: "Black Bishop", white: false },
  bP: { symbol: "♟", label: "Black Pawn", white: false },
};

const puzzles: ChessPuzzle[] = [
  {
    id: "back-rank",
    title: "Puzzle 1/2 · Back-Rank Mate in 1",
    hint: "White to move. Deliver checkmate along the 8th rank.",
    solutionFrom: "d1",
    solutionTo: "d8",
    solutionNotation: "Rd8#",
    pieces: {
      g8: "bK",
      f7: "bP",
      g7: "bP",
      h7: "bP",
      d1: "wR",
      g1: "wK",
    },
  },
  {
    id: "battery",
    title: "Puzzle 2/2 · Diagonal Battery Mate in 1",
    hint: "White to move. Strike the g7 pawn supported by the b2 bishop.",
    solutionFrom: "g4",
    solutionTo: "g7",
    solutionNotation: "Qxg7#",
    pieces: {
      h8: "bK",
      g8: "bB",
      g7: "bP",
      h7: "bP",
      g4: "wQ",
      b2: "wB",
      g1: "wK",
    },
  },
];

const files = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;
const ranks = [8, 7, 6, 5, 4, 3, 2, 1] as const;

/**
 * Interactive playable 8x8 tactical chess puzzle celebrating Soojan's
 * tournament chess training at Dibyendu Barua Chess Academy.
 */
export function ChessMiniBoard() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const puzzle = puzzles[puzzleIdx];

  const activePieces: Record<string, PieceCode> = solved
    ? (() => {
        const next = { ...puzzle.pieces };
        const moving = next[puzzle.solutionFrom];
        delete next[puzzle.solutionFrom];
        if (moving) next[puzzle.solutionTo] = moving;
        return next;
      })()
    : puzzle.pieces;

  function resetPuzzle(nextIdx = puzzleIdx) {
    setPuzzleIdx(nextIdx);
    setSelected(null);
    setSolved(false);
    setErrorMsg("");
  }

  function handleSquareClick(square: string) {
    if (solved) return;
    const piece = activePieces[square];

    if (!selected) {
      if (piece && pieceGlyphs[piece].white) {
        setSelected(square);
        setErrorMsg("");
      }
      return;
    }

    if (selected === square) {
      setSelected(null);
      return;
    }

    if (selected === puzzle.solutionFrom && square === puzzle.solutionTo) {
      setSolved(true);
      setSelected(null);
      setErrorMsg("");
      return;
    }

    if (piece && pieceGlyphs[piece].white) {
      setSelected(square);
      setErrorMsg("");
      return;
    }

    setSelected(null);
    setErrorMsg("Not mate in 1 — look for the forcing check!");
  }

  return (
    <div className="chess-lab">
      <div className="chess-toolbar">
        <span className="chess-prompt">{puzzle.title}</span>
        <div className="chess-actions">
          <button
            type="button"
            className="chess-mini-btn"
            onClick={() => resetPuzzle(puzzleIdx)}
          >
            Reset
          </button>
          <button
            type="button"
            className="chess-mini-btn"
            onClick={() => resetPuzzle((puzzleIdx + 1) % puzzles.length)}
          >
            Next Puzzle
          </button>
        </div>
      </div>

      <div
        className="chess-board-grid"
        role="group"
        aria-label={`${puzzle.title}. ${puzzle.hint}`}
      >
        {ranks.map((rank, rIdx) =>
          files.map((file, fIdx) => {
            const square = `${file}${rank}`;
            const isLight = (rIdx + fIdx) % 2 === 0;
            const piece = activePieces[square];
            const pieceInfo = piece ? pieceGlyphs[piece] : null;
            const isSelected = selected === square;
            const showTargetDot =
              selected === puzzle.solutionFrom && square === puzzle.solutionTo;

            return (
              <button
                key={square}
                type="button"
                className={`chess-square ${isLight ? "is-light" : "is-dark"}${
                  isSelected ? " is-selected" : ""
                }${showTargetDot ? " is-target" : ""}`}
                onClick={() => handleSquareClick(square)}
                aria-label={`${square}${pieceInfo ? `, ${pieceInfo.label}` : ""}`}
              >
                {pieceInfo && (
                  <span
                    className={
                      pieceInfo.white
                        ? "chess-piece-white"
                        : "chess-piece-black"
                    }
                    aria-hidden="true"
                  >
                    {pieceInfo.symbol}
                  </span>
                )}
              </button>
            );
          }),
        )}
      </div>

      <div
        className={`chess-status${
          solved ? " is-solved" : errorMsg ? " is-error" : " muted"
        }`}
        aria-live="polite"
      >
        {solved
          ? `Checkmate! ${puzzle.solutionNotation} — clean tactical finish.`
          : errorMsg || puzzle.hint}
      </div>
    </div>
  );
}

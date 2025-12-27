import { useState } from "react";
import "./App.css";

const emptyGrid = Array.from({ length: 9 }, () =>
  Array(9).fill("")
);

export default function App() {
  const [grid, setGrid] = useState(emptyGrid);
  const [message, setMessage] = useState("");
  const [invalidCells, setInvalidCells] = useState([]);

  const handleChange = (r, c, value) => {
    if (value === "" || /^[1-9]$/.test(value)) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[r][c] = value;
      setGrid(newGrid);
    }
  };

  const validateSudoku = () => {
    const conflicts = [];
    const seenRow = Array.from({ length: 9 }, () => ({}));
    const seenCol = Array.from({ length: 9 }, () => ({}));
    const seenBox = Array.from({ length: 9 }, () => ({}));

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = grid[r][c];
        if (!val) continue;

        const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);

        if (seenRow[r][val] !== undefined) {
          conflicts.push([r, c], [r, seenRow[r][val]]);
        } else seenRow[r][val] = c;

        if (seenCol[c][val] !== undefined) {
          conflicts.push([r, c], [seenCol[c][val], c]);
        } else seenCol[c][val] = r;

        if (seenBox[box][val]) {
          conflicts.push([r, c], seenBox[box][val]);
        } else seenBox[box][val] = [r, c];
      }
    }

    if (conflicts.length > 0) {
      setInvalidCells(conflicts);
      setMessage("❌ Invalid Sudoku! Conflicts found.");
    } else {
      setInvalidCells([]);
      setMessage("✅ Sudoku is valid so far!");
    }
  };

  const clearBoard = () => {
    setGrid(emptyGrid);
    setInvalidCells([]);
    setMessage("");
  };

  const isInvalid = (r, c) =>
    invalidCells.some(([rr, cc]) => rr === r && cc === c);

  return (
    <div className="container">
      <div className="card">
        <h1>Sudoku Validator</h1>
        <p className="subtitle">Enter numbers 1-9 and validate the board.</p>

        <div className="board">
          {grid.map((row, r) =>
            row.map((cell, c) => (
              <input
                key={`${r}-${c}`}
                className={`cell ${isInvalid(r, c) ? "invalid" : ""}`}
                value={cell}
                onChange={(e) => handleChange(r, c, e.target.value)}
              />
            ))
          )}
        </div>

        <div className="actions">
          <button className="primary" onClick={validateSudoku}>
            Validate
          </button>
          <button className="danger" onClick={clearBoard}>
            Clear
          </button>
        </div>

        {message && <div className="message">{message}</div>}
      </div>
    </div>
  );
}

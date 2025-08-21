/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";

// Helper: get the BINGO letter for a number
function getLastLetter(n: number): "B" | "I" | "N" | "G" | "O" {
  if (n >= 1 && n <= 15) return "B";
  if (n >= 16 && n <= 30) return "I";
  if (n >= 31 && n <= 45) return "N";
  if (n >= 46 && n <= 60) return "G";
  if (n >= 61 && n <= 75) return "O";
  return "B";
}

// Helper: get BINGO columns
const getBingoColumns = (numbers: number[]) => {
  const columns = {
    B: [] as number[],
    I: [] as number[],
    N: [] as number[],
    G: [] as number[],
    O: [] as number[],
  };
  numbers.forEach((n) => {
    if (n >= 1 && n <= 15) columns.B.push(n);
    else if (n >= 16 && n <= 30) columns.I.push(n);
    else if (n >= 31 && n <= 45) columns.N.push(n);
    else if (n >= 46 && n <= 60) columns.G.push(n);
    else if (n >= 61 && n <= 75) columns.O.push(n);
  });
  // Sort each column
  Object.values(columns).forEach((arr) => arr.sort((a, b) => a - b));
  return columns;
};

const columnColors = {
  B: "from-blue-700 to-blue-400",
  I: "from-blue-500 to-blue-300",
  N: "from-pink-600 to-pink-400",
  G: "from-green-600 to-green-400",
  O: "from-orange-600 to-orange-400",
};

export default function BingoCaller() {
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const [lastCalled, setLastCalled] = useState<number | null>(null);
  const [isCalling, setIsCalling] = useState(false);

  const allBingoNumbers = Array.from({ length: 75 }, (_, i) => i + 1);

  const callNumber = () => {
    const available = allBingoNumbers.filter((n) => !calledNumbers.includes(n));
    if (available.length === 0) return;
    const idx = Math.floor(Math.random() * available.length);
    const number = available[idx];
    setCalledNumbers([...calledNumbers, number]);
    setLastCalled(number);
    setIsCalling(true);
    setTimeout(() => setIsCalling(false), 1200);
  };

  const resetCaller = () => {
    setCalledNumbers([]);
    setLastCalled(null);
  };

  const columns = getBingoColumns(calledNumbers);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Controls */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
        <button
          onClick={callNumber}
          disabled={calledNumbers.length >= 75}
          className="bg-gradient-to-r from-pink-600 to-pink-400 text-white px-8 py-4 rounded-xl font-extrabold text-2xl shadow-lg hover:from-pink-700 hover:to-pink-500 transition-colors disabled:bg-gray-400 disabled:text-gray-200"
        >
          ✨ Cantar pedra
        </button>
        <button
          onClick={resetCaller}
          className="bg-gradient-to-r from-gray-700 to-gray-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow hover:from-gray-800 hover:to-gray-600 transition-colors"
        >
          Jogar novamente
        </button>
      </div>

      {/* Last called number (smaller, consistent letter style) */}
      <div className="flex flex-col items-center mb-8">
        {lastCalled ? (
          <div className="flex flex-col items-center">
            <span className="flex items-center justify-center gap-2">
              <span
                className={`w-12 h-12 md:w-16 md:h-16 rounded-lg font-extrabold text-[60px] p-10 flex items-center justify-center bg-gradient-to-r ${
                  (columnColors as any)[getLastLetter(lastCalled)]
                } text-white drop-shadow-glitter-glow`}
              >
                {getLastLetter(lastCalled)}
              </span>
              <span
                className="text-[80px] font-extrabold text-yellow-300 drop-shadow-glitter-glow animate-glitter"
                style={{ letterSpacing: "0.1em" }}
              >
                {lastCalled}
              </span>
            </span>
            <span className="text-pink-200 font-bold text-2xl mt-2">
              Último número
            </span>
          </div>
        ) : (
          <span className="text-7xl font-extrabold text-gray-400">--</span>
        )}
      </div>

      {/* BINGO columns history, 5 per row, 100% width, bigger numbers */}
      <div className="w-full bg-white/5 rounded-2xl p-4 md:p-8 flex flex-col md:flex-row gap-4 justify-center items-start border-2 border-white/10 shadow-xl">
        {(["B", "I", "N", "G", "O"] as const).map((col) => {
          const colNumbers = columns[col] || [];
          const rows = [];
          for (let i = 0; i < colNumbers.length; i += 5) {
            rows.push(colNumbers.slice(i, i + 5));
          }
          return (
            <div
              key={col}
              className="flex-1 min-w-[120px] flex flex-col items-center"
            >
              <div
                className={`w-full text-center py-2 mb-3 rounded-lg font-extrabold text-[40px] text-white bg-gradient-to-r ${columnColors[col]}`}
              >
                {col}
              </div>
              <div className="flex flex-col gap-3 w-full items-center">
                {colNumbers.length === 0 ? (
                  <span className="text-gray-500 text-lg">-</span>
                ) : (
                  rows.map((row, rowIdx) => (
                    <div
                      key={rowIdx}
                      className="flex flex-row justify-center gap-3 mb-2"
                    >
                      {row.map((n) => (
                        <span
                          key={n}
                          className={`w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 text-white font-extrabold text-4xl flex items-center justify-center border-4 border-white/30 shadow-lg ${
                            lastCalled === n
                              ? "ring-4 ring-yellow-300 scale-110 z-10"
                              : ""
                          } transition-all`}
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

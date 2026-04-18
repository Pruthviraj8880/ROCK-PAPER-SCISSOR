import { useState } from "react";
import "./App.css";

export default function App() {
  const [compMove, setCompmove] = useState(0);
  const [userMove, setUsermove] = useState(0);
  const [userscore, setuserScore] = useState(0);
  const [compscore, setcompScore] = useState(0);

  const emojidata = {
    0: "🪨",
    1: "📄",
    2: "✂️",
  };

  function handleClick(move) {
    const comp = Math.floor(Math.random() * 3);

    setUsermove(move);
    setCompmove(comp);

    if (move === comp) return;

    if (
    (move === 0 && comp === 2) ||
    (move === 1 && comp === 0) ||
    (move === 2 && comp === 1)
    ) {
        setuserScore((prev) => prev + 1);
    } else {
      setcompScore((prev) => prev + 1);
    }
  }

  return (
  <div className="container">
    <h1>You vs Computer</h1>

    <div className="moves">
      {emojidata[userMove]} : {emojidata[compMove]}
    </div>

    <div className="score">
      {userscore} : {compscore}
    </div>

    <button onClick={() => handleClick(0)}>🪨 Rock</button>
    <button onClick={() => handleClick(1)}>📄 Paper</button>
    <button onClick={() => handleClick(2)}>✂️ Scissors</button>
  </div>
);
}
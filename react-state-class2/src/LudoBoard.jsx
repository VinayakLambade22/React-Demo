import { useState } from "react";

export default function LudoBoard() {
  let [moves, setMoves] = useState({ blue: 0, yellow: 0, green: 0, red: 0 });
  let [arr, setArr] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  let updateBlue = () => {
    setMoves((PrevMoves) => {
      return { ...PrevMoves, blue: PrevMoves.blue + 1 };
    });

    setArr((PrevArr) => {
      return [...PrevArr, "blue moves"];
    });
  };

  let updateYellow = () => {
    setMoves((PrevMoves) => {
      return { ...PrevMoves, yellow: PrevMoves.yellow + 1 };
    });
  };

  let updateGreen = () => {
    setMoves((PrevMoves) => {
      return { ...PrevMoves, green: PrevMoves.green + 1 };
    });
  };

  let updateRed = () => {
    setMoves((PrevMoves) => {
      return { ...PrevMoves, red: PrevMoves.red + 1 };
    });
  };
  return (
    <div>
      <p>Game Begin</p>
      <div className="board">
        <p>Blue Moves={moves.blue}</p>
        <button style={{ backgroundColor: "blue" }} onClick={updateBlue}>
          +1
        </button>
        <p>Yellow Moves={moves.yellow}</p>
        <button
          style={{ backgroundColor: "yellow", color: "black" }}
          onClick={updateYellow}
        >
          +1
        </button>
        <p>Green Moves={moves.green}</p>
        <button style={{ backgroundColor: "green" }} onClick={updateGreen}>
          +1
        </button>
        <p>Red Moves={moves.red}</p>
        <button style={{ backgroundColor: "red" }} onClick={updateRed}>
          +1
        </button>
      </div>
    </div>
  );
}

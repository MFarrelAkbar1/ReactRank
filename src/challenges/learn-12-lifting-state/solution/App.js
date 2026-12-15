import { useState } from "react";
import TeamScore from "./components/TeamScore";
import "./styles.css";

export default function App() {
  const [red, setRed] = useState(0);
  const [blue, setBlue] = useState(0);

  let leader = "It's a tie";
  if (red > blue) leader = "Red is winning";
  if (blue > red) leader = "Blue is winning";

  function reset() {
    setRed(0);
    setBlue(0);
  }

  return (
    <div className="app">
      <h1>Scoreboard</h1>
      <div className="teams">
        <TeamScore name="Red" score={red} onScore={() => setRed(red + 1)} />
        <TeamScore name="Blue" score={blue} onScore={() => setBlue(blue + 1)} />
      </div>
      <p data-testid="leader">{leader}</p>
      <button data-testid="reset-button" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

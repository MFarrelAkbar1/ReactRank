import { useState } from "react";
import "./styles.css";

export default function App() {
  const [progress, setProgress] = useState(0);

  return (
    <div className="app">
      <h1>Download progress</h1>
      <div className="track">
        <div
          data-testid="bar"
          className={progress === 100 ? "bar complete" : "bar"}
          style={{ width: `${progress}%` }}
        />
      </div>
      <p data-testid="label">{progress}%</p>
      <button data-testid="minus-button" onClick={() => setProgress(Math.max(progress - 10, 0))}>
        −10
      </button>{" "}
      <button data-testid="plus-button" onClick={() => setProgress(Math.min(progress + 10, 100))}>
        +10
      </button>
    </div>
  );
}

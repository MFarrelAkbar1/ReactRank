import { useState } from "react";
import "./styles.css";

export default function App() {
  const [progress, setProgress] = useState(0);

  // TODO: +10 and −10 buttons. Keep progress between 0 and 100.

  return (
    <div className="app">
      <h1>Download progress</h1>
      <div className="track">
        {/* TODO: set the width from progress, and add the "complete" class at 100 */}
        <div data-testid="bar" className="bar" />
      </div>
      <p data-testid="label">{progress}%</p>
      <button data-testid="minus-button">−10</button>{" "}
      <button data-testid="plus-button">+10</button>
    </div>
  );
}

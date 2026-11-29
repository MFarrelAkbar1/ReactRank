import { useState } from "react";
import "./styles.css";

export default function App() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="app">
      <h1>Secret box</h1>
      <button data-testid="toggle-button" onClick={() => setVisible(!visible)}>
        {visible ? "Hide secret" : "Show secret"}
      </button>
      {visible && <p data-testid="secret">🎁 The secret is: React is fun!</p>}
    </div>
  );
}

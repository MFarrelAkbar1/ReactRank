import { useState } from "react";
import "./styles.css";

export default function App() {
  const [name, setName] = useState("");

  return (
    <div className="app">
      <h1>Name preview</h1>
      <input
        data-testid="name-input"
        placeholder="Type your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p data-testid="preview">Hello, {name || "stranger"}!</p>
      <p data-testid="char-count">{name.length} characters</p>
    </div>
  );
}

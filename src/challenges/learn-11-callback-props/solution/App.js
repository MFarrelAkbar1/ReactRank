import { useState } from "react";
import ColorButton from "./components/ColorButton";
import "./styles.css";

const COLORS = ["red", "green", "blue"];

export default function App() {
  const [picked, setPicked] = useState(null);

  return (
    <div className="app">
      <h1>Pick a color</h1>
      {COLORS.map((color) => (
        <ColorButton key={color} color={color} onPick={setPicked} />
      ))}
      <p data-testid="result" style={{ color: picked ?? "inherit" }}>
        {picked ? `You picked ${picked}` : "Nothing picked yet"}
      </p>
    </div>
  );
}

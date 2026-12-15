import ColorButton from "./components/ColorButton";
import "./styles.css";

const COLORS = ["red", "green", "blue"];

export default function App() {
  // TODO: keep the picked color in state (nothing picked at the start)

  return (
    <div className="app">
      <h1>Pick a color</h1>
      {/* TODO: one ColorButton for every color in COLORS */}
      <ColorButton />
      {/* TODO: "Nothing picked yet" or "You picked <color>" */}
      <p data-testid="result">Nothing picked yet</p>
    </div>
  );
}

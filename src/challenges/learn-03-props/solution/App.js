import Greeting from "./components/Greeting";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <h1>Greetings</h1>
      <Greeting name="Rani" emoji="🌸" />
      <Greeting name="Budi" emoji="⚽" />
      <Greeting name="Sari" />
    </div>
  );
}

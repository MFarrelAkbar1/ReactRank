import Greeting from "./components/Greeting";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <h1>Greetings</h1>
      {/* TODO: render three greetings: Rani, Budi and Sari */}
      <Greeting />
    </div>
  );
}

import "./styles.css";

export default function App() {
  const name = "Rani";
  const age = 17;
  const hobbies = ["coding", "music", "football"];

  return (
    <div className="app">
      <h1>About me</h1>
      {/* TODO: <p data-testid="name">        → "Name: Rani"               */}
      {/* TODO: <p data-testid="shout">       → "RANI"                     */}
      {/* TODO: <p data-testid="next-age">    → "Next year you will be 18" */}
      {/* TODO: <p data-testid="hobby-count"> → "You have 3 hobbies"       */}
    </div>
  );
}

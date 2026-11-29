import "./styles.css";

export default function App() {
  // TODO: store whether the secret is visible (true/false) in state

  return (
    <div className="app">
      <h1>Secret box</h1>
      <button data-testid="toggle-button">Show secret</button>
      {/* TODO: only render this when the secret is visible */}
      <p data-testid="secret">🎁 The secret is: React is fun!</p>
    </div>
  );
}

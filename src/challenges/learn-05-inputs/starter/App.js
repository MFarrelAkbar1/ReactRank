import "./styles.css";

export default function App() {
  // TODO: keep the name in state, then connect the input with value + onChange

  return (
    <div className="app">
      <h1>Name preview</h1>
      <input data-testid="name-input" placeholder="Type your name" />
      <p data-testid="preview">Hello, stranger!</p>
      {/* TODO: <p data-testid="char-count"> → "4 characters" */}
    </div>
  );
}

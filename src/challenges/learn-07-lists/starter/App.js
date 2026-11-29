import "./styles.css";

const fruits = [
  { id: 1, name: "Apple", emoji: "🍎" },
  { id: 2, name: "Banana", emoji: "🍌" },
  { id: 3, name: "Grapes", emoji: "🍇" },
  { id: 4, name: "Mango", emoji: "🥭" },
];

export default function App() {
  return (
    <div className="app">
      <h1>Fruits</h1>
      <ul data-testid="fruit-list">
        {/* TODO: use fruits.map(...) to render every fruit */}
        <li data-testid="fruit-item">🍎 Apple</li>
      </ul>
      {/* TODO: <p data-testid="fruit-count"> → "4 fruits" */}
    </div>
  );
}

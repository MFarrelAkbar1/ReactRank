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
        {fruits.map((fruit) => (
          <li key={fruit.id} data-testid="fruit-item">
            {fruit.emoji} {fruit.name}
          </li>
        ))}
      </ul>
      <p data-testid="fruit-count">{fruits.length} fruits</p>
    </div>
  );
}

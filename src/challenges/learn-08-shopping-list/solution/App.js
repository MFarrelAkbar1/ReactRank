import { useState } from "react";
import "./styles.css";

let nextId = 1; // simple unique ids for new items

export default function App() {
  const [items, setItems] = useState([]); // each item: { id, text }
  const [text, setText] = useState("");

  function addItem() {
    const trimmed = text.trim();
    if (!trimmed) return;
    setItems([...items, { id: nextId++, text: trimmed }]);
    setText("");
  }

  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <h1>Shopping list</h1>
      <input
        data-testid="item-input"
        placeholder="e.g. milk"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />{" "}
      <button data-testid="add-button" onClick={addItem}>
        Add
      </button>

      <ul>
        {items.map((item) => (
          <li key={item.id} data-testid="list-item">
            <span data-testid="item-text">{item.text}</span>{" "}
            <button data-testid="remove-button" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p data-testid="item-count">
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>
    </div>
  );
}

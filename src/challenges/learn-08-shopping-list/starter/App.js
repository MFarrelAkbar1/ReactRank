import { useState } from "react";
import "./styles.css";

export default function App() {
  const [items, setItems] = useState([]); // each item: { id, text }
  // TODO: keep the input text in state too

  function addItem() {
    // TODO: trim the text, ignore empty text, add a new item, clear the input
  }

  function removeItem(id) {
    // TODO: remove the item with this id (hint: filter)
  }

  return (
    <div className="app">
      <h1>Shopping list</h1>
      <input data-testid="item-input" placeholder="e.g. milk" />{" "}
      <button data-testid="add-button" onClick={addItem}>
        Add
      </button>

      <ul>
        {/* TODO: render every item as
            <li data-testid="list-item">
              <span data-testid="item-text">...</span>
              <button data-testid="remove-button">Remove</button>
            </li>
        */}
      </ul>

      {/* TODO: "0 items" / "1 item" / "2 items" */}
      <p data-testid="item-count">0 items</p>
    </div>
  );
}

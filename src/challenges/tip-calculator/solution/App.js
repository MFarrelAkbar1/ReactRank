import { useState } from "react";
import "./styles.css";

const PERCENTAGES = [10, 15, 20];

const money = (n) => `$${n.toFixed(2)}`;

export default function App() {
  const [bill, setBill] = useState("");
  const [percent, setPercent] = useState(15);

  const amount = Number(bill) || 0;
  const tip = (amount * percent) / 100;
  const total = amount + tip;

  return (
    <div className="calculator">
      <h1>Tip Calculator</h1>

      <label>
        Bill
        <input
          type="number"
          data-testid="bill-input"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
        />
      </label>

      <div className="tips">
        {PERCENTAGES.map((p) => (
          <button
            key={p}
            data-testid={`tip-${p}`}
            aria-pressed={percent === p}
            onClick={() => setPercent(p)}
          >
            {p}%
          </button>
        ))}
      </div>

      <p>
        Tip: <strong data-testid="tip-amount">{money(tip)}</strong>
      </p>
      <p>
        Total: <strong data-testid="total-amount">{money(total)}</strong>
      </p>
    </div>
  );
}

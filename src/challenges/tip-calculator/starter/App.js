import "./styles.css";

const PERCENTAGES = [10, 15, 20];

export default function App() {
  // TODO: keep the bill text and the selected percentage in state
  // TODO: calculate the tip and the total from them

  return (
    <div className="calculator">
      <h1>Tip Calculator</h1>

      <label>
        Bill
        <input type="number" data-testid="bill-input" />
      </label>

      <div className="tips">
        {PERCENTAGES.map((p) => (
          <button key={p} data-testid={`tip-${p}`}>
            {p}%
          </button>
        ))}
      </div>

      <p>
        Tip: <strong data-testid="tip-amount">$0.00</strong>
      </p>
      <p>
        Total: <strong data-testid="total-amount">$0.00</strong>
      </p>
    </div>
  );
}

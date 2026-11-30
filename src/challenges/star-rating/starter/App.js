import "./styles.css";

const STARS = [1, 2, 3, 4, 5];

export default function App() {
  // TODO: keep the rating (0 to 5) in state
  // TODO: fill the stars up to the rating and set aria-pressed
  // TODO: clicking the current rating again clears it
  // TODO: show the label and make Reset work

  return (
    <div className="rating">
      <h1>Rate this lesson</h1>
      <div className="stars">
        {STARS.map((n) => (
          <button key={n} className="star" data-testid="star">
            ☆
          </button>
        ))}
      </div>
      <p data-testid="rating-label">No rating yet</p>
      <button className="reset" data-testid="reset">
        Reset
      </button>
    </div>
  );
}

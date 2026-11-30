import { useState } from "react";
import "./styles.css";

const STARS = [1, 2, 3, 4, 5];

export default function App() {
  const [rating, setRating] = useState(0);

  const choose = (n) => setRating((current) => (current === n ? 0 : n));

  return (
    <div className="rating">
      <h1>Rate this lesson</h1>
      <div className="stars">
        {STARS.map((n) => {
          const filled = n <= rating;
          return (
            <button
              key={n}
              className="star"
              data-testid="star"
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              aria-pressed={filled}
              onClick={() => choose(n)}
            >
              {filled ? "★" : "☆"}
            </button>
          );
        })}
      </div>
      <p data-testid="rating-label">
        {rating === 0 ? "No rating yet" : `${rating} / 5`}
      </p>
      <button className="reset" data-testid="reset" onClick={() => setRating(0)}>
        Reset
      </button>
    </div>
  );
}

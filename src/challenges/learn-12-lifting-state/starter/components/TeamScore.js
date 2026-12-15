import { useState } from "react";

// TODO: the score lives here, so App can't see it.
// Remove this state and receive `name`, `score` and `onScore` as props instead.
export default function TeamScore({ name }) {
  const [score, setScore] = useState(0);

  return (
    <div className="team">
      <h2 data-testid="team-name">{name}</h2>
      <p data-testid="team-score">{score}</p>
      <button data-testid="score-button" onClick={() => setScore(score + 1)}>
        +1
      </button>
    </div>
  );
}

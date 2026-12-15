export default function TeamScore({ name, score, onScore }) {
  return (
    <div className="team">
      <h2 data-testid="team-name">{name}</h2>
      <p data-testid="team-score">{score}</p>
      <button data-testid="score-button" onClick={onScore}>
        +1
      </button>
    </div>
  );
}

import TeamScore from "./components/TeamScore";
import "./styles.css";

export default function App() {
  // TODO: keep both scores here, starting at 0

  return (
    <div className="app">
      <h1>Scoreboard</h1>
      <div className="teams">
        {/* TODO: pass score and onScore to each team */}
        <TeamScore name="Red" />
        <TeamScore name="Blue" />
      </div>
      {/* TODO: "It's a tie", "Red is winning" or "Blue is winning" */}
      <p data-testid="leader">It's a tie</p>
      {/* TODO: set both scores back to 0 */}
      <button data-testid="reset-button">Reset</button>
    </div>
  );
}

import "./styles.css";

export default function App() {
  // TODO: keep the password text in state (controlled input)
  // TODO: keep "is the password visible?" in state
  // TODO: switch the input type and the button text
  // TODO: show the hint only when something is typed

  return (
    <div className="field">
      <label htmlFor="password">Password</label>
      <div className="row">
        <input id="password" type="password" data-testid="password-input" />
        <button data-testid="toggle-visibility">Show</button>
      </div>
    </div>
  );
}

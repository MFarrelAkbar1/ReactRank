import { useState } from "react";
import "./styles.css";

export default function App() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  const isLongEnough = password.length >= 8;

  return (
    <div className="field">
      <label htmlFor="password">Password</label>
      <div className="row">
        <input
          id="password"
          type={visible ? "text" : "password"}
          data-testid="password-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button data-testid="toggle-visibility" onClick={() => setVisible((v) => !v)}>
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {password.length > 0 && (
        <p className={isLongEnough ? "hint good" : "hint short"} data-testid="password-hint">
          {isLongEnough ? "Looks good" : "Too short"}
        </p>
      )}
    </div>
  );
}

import { useState } from "react";
import "./styles.css";

export default function App() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState(null); // the email we signed up, or null

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    setError("");
    setSentTo(trimmed);
  }

  if (sentTo) {
    return (
      <div className="app">
        <h1>Join our newsletter</h1>
        <p data-testid="success" className="success">
          Thanks! We'll write to {sentTo}.
        </p>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Join our newsletter</h1>
      <form data-testid="signup-form" onSubmit={handleSubmit}>
        <input
          data-testid="email-input"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />{" "}
        <button data-testid="submit-button" type="submit">
          Subscribe
        </button>
        {error && (
          <p data-testid="error" className="error">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

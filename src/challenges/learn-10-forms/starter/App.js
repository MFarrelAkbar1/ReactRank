import { useState } from "react";
import "./styles.css";

export default function App() {
  const [email, setEmail] = useState("");
  // TODO: more state: an error message, and whether the form was sent

  function handleSubmit(e) {
    // TODO: stop the page reload, trim the email, then show an error or the thank-you message
  }

  // TODO: after a valid email, show only
  // <p data-testid="success" className="success">Thanks! We'll write to ...</p>

  return (
    <div className="app">
      <h1>Join our newsletter</h1>
      {/* TODO: call handleSubmit when the form is sent */}
      <form data-testid="signup-form">
        <input
          data-testid="email-input"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />{" "}
        <button data-testid="submit-button" type="submit">
          Subscribe
        </button>
        {/* TODO: <p data-testid="error" className="error">...</p> when there is an error */}
      </form>
    </div>
  );
}

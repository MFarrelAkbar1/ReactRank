import "./styles.css";

export default function App() {
  // ❌ This does not work: React doesn't re-render when a normal variable changes.
  // TODO: replace it with useState (import it from "react").
  let likes = 0;

  return (
    <div className="app">
      <h1>My Post</h1>
      <p>
        <span data-testid="like-count">{likes}</span> likes
      </p>
      <button data-testid="like-button" onClick={() => (likes = likes + 1)}>
        👍 Like
      </button>
      {/* TODO: add a Reset button with data-testid="reset-button" */}
    </div>
  );
}

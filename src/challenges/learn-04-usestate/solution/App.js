import { useState } from "react";
import "./styles.css";

export default function App() {
  const [likes, setLikes] = useState(0);

  return (
    <div className="app">
      <h1>My Post</h1>
      <p>
        <span data-testid="like-count">{likes}</span> likes
      </p>
      <button data-testid="like-button" onClick={() => setLikes(likes + 1)}>
        👍 Like
      </button>{" "}
      <button data-testid="reset-button" onClick={() => setLikes(0)}>
        Reset
      </button>
    </div>
  );
}

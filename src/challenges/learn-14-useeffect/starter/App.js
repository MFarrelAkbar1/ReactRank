// import
import { useState } from "react";
import "./styles.css";

export default function App() {
  const [unread, setUnread] = useState(3);

  // TODO: useEffect that sets document.title to "(3) Inbox", or "Inbox" when unread is 0

  return (
    <div className="app">
      <h1>Inbox</h1>
      <p data-testid="unread">{unread} unread</p>
      <button data-testid="read-button" onClick={() => setUnread(Math.max(unread - 1, 0))}>
        Read one
      </button>{" "}
      <button data-testid="new-button" onClick={() => setUnread(unread + 1)}>
        New message
      </button>
    </div>
  );
}

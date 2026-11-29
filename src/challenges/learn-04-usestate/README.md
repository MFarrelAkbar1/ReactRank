# Lesson 4: State and Events

## The problem

Open `App.js` and click **Like** in the preview a few times. Nothing changes! The code adds 1 to `likes`, but React doesn't know it should draw the page again. A normal variable is also reset to `0` every time the component runs.

## The idea: `useState`

**State** is data that React remembers between renders. When you change it, React re-renders the component with the new value:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); // 0 is the starting value

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

- `useState(0)` returns two things: the **current value** (`count`) and a **function to change it** (`setCount`).
- Never change state directly (`count = count + 1` ❌). Always call the setter (`setCount(count + 1)` ✅).
- `onClick={...}` takes a **function**. Write `onClick={() => setCount(0)}`, not `onClick={setCount(0)}`, which would run immediately.

## Your task

Fix the like button in `App.js`:

1. The like count starts at `0`.
2. Clicking **👍 Like** adds 1.
3. Add a **Reset** button that sets the count back to `0`.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| The number of likes | `like-count` |
| Like button | `like-button` |
| Reset button | `reset-button` |

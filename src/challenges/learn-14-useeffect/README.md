# Lesson 14: Side Effects with useEffect

## The idea: keep something outside React in sync

A component's job is to return JSX. Sometimes you also need to change something **outside** the page you render: the browser tab's title, a timer, a saved value. These are **side effects**. Put them in `useEffect`:

```jsx
import { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    document.title = `${seconds}s`;
  }, [seconds]);
  // ...
}
```

- React runs the effect **after** the component is shown on the page.
- The array at the end (`[seconds]`) lists the values the effect uses. React runs the effect again only when one of them changes.
- Don't set `document.title` directly in the component body. Effects are the place for it.

## Your task

`App.js` is a small inbox. The buttons already work. Now keep the **browser tab title** in sync with the number of unread messages:

1. With unread messages, the title is `(<unread>) Inbox`, for example `(3) Inbox`.
2. With no unread messages, the title is just `Inbox`.
3. The title updates every time the number changes, from **Read one** or **New message**.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Unread counter | `unread` |
| Read one button | `read-button` |
| New message button | `new-button` |

(The title itself is `document.title`, so it has no test id.)

## What's next?

You finished the tutorial! 🎉 You now know components, props, state, events, inputs, forms, lists and effects. You are ready for the **Easy** challenges. **Step Counter** and **Todo Filter** are good first picks.

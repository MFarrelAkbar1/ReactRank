# Lesson 6: Show and Hide

## The idea: conditional rendering

JSX is JavaScript, so you can decide **what** to render with normal JavaScript logic. Two common patterns:

```jsx
// && → render something only when a condition is true
{isLoggedIn && <p>Welcome back!</p>}

// ? : → choose between two things
<button>{isOpen ? "Close" : "Open"}</button>
```

A boolean in state is perfect for this. To flip it, use `!`:

```jsx
const [isOpen, setIsOpen] = useState(false);
<button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
```

## Your task

Right now the secret message is always visible. Change `App.js` so that:

1. The secret is **hidden** at the start. It should not be in the page at all (not just invisible).
2. The button says **Show secret** while the secret is hidden.
3. Clicking the button shows the secret, and the button text changes to **Hide secret**.
4. Clicking again hides it.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Toggle button | `toggle-button` |
| Secret message (`<p>`) | `secret` |

> 💡 **Hint:** one `useState(false)`, one `&&` for the message, and one `? :` for the button text.

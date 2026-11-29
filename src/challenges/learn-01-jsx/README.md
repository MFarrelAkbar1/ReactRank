# Lesson 1: Your First Component

Welcome to the **Tutorial**! Each lesson teaches one React idea and gives you a small task. When all tests pass, the next lesson is waiting for you.

## The idea: a component is a function that returns JSX

A React **component** is a normal JavaScript function. It returns **JSX**, which looks like HTML but lives inside your JavaScript:

```jsx
export default function App() {
  return (
    <div>
      <h1>My page</h1>
      <p>Some text</p>
    </div>
  );
}
```

A few rules:

- A component returns **one** outer element. Wrap several elements in a `<div>` (or `<>...</>`).
- Use `className` instead of `class`.
- Every tag must be closed: `<br />`, `<img />`.

## How this site works

1. Edit the code in the middle panel. The **Preview** on the right updates as you type.
2. Click **▶ Run Tests**. Hidden tests check your work and give you a score.
3. The tests find elements by their `data-testid` attribute, for example `<h1 data-testid="title">`.

## Your task

Inside the `<div className="app">` in `App.js`:

1. Add an `<h1>` with the text **Hello, React!**
2. Add a `<p>` with the text **I am learning React.**

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| The `<h1>` | `title` |
| The `<p>` | `subtitle` |

> 💡 **Hint:** `<h1 data-testid="title">Hello, React!</h1>`. The text must match exactly, including the comma and the exclamation mark.

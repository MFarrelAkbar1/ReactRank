# Lesson 5: Text Inputs

## The idea: a controlled input

To read what the user types, keep the text in **state** and connect the input to it:

```jsx
const [text, setText] = useState("");

<input value={text} onChange={(e) => setText(e.target.value)} />
<p>You typed: {text}</p>
```

- `value={text}` → the input always shows what is in state.
- `onChange` runs on every key press. `e.target.value` is the new text in the input.
- Because the text is in state, you can use it anywhere else on the page.

This is called a **controlled input**: React state is the single source of truth.

## Your task

Build a live name preview:

1. A text input that starts **empty**.
2. A preview that says `Hello, <name>!` while the user types.
   - When the input is empty, show `Hello, stranger!`
3. A counter that shows `<n> characters`, where `n` is the length of the text.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Text input | `name-input` |
| Preview text | `preview` |
| Character counter | `char-count` |

## Example

| Input | Preview | Counter |
|---|---|---|
| *(empty)* | `Hello, stranger!` | `0 characters` |
| `Budi` | `Hello, Budi!` | `4 characters` |

> 💡 **Hint:** you can choose what to show with the `||` operator: `name || "stranger"` gives `"stranger"` when `name` is an empty string.

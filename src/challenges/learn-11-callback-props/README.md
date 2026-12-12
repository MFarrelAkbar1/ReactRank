# Lesson 11: Passing Functions as Props

## The idea: a child tells its parent what happened

Props let a parent send data **down** to a child. To send something back **up**, the parent passes a **function** as a prop and the child calls it:

```jsx
// components/SizeButton.js
export default function SizeButton({ size, onChoose }) {
  return <button onClick={() => onChoose(size)}>{size}</button>;
}

// App.js
const [size, setSize] = useState("M");

<SizeButton size="S" onChoose={setSize} />
<SizeButton size="L" onChoose={(s) => setSize(s)} />
<p>Size: {size}</p>
```

- The child doesn't know what the function does. It only calls it at the right moment.
- By habit these props are named `on<Something>`: `onChoose`, `onDelete`, `onChange`.
- The state lives in the parent, so the parent can show it anywhere.

## Your task

**1. `components/ColorButton.js`** (opens first)

`ColorButton` gets two props, `color` and `onPick`:
- The button's text is the color name, for example `red`.
- When it is clicked, it calls `onPick(color)`.

**2. `App.js`**

- Render one `ColorButton` for each color in `COLORS`, in the same order. (Use `map`, and the color itself as `key`.)
- Keep the picked color in state. At the start nothing is picked.
- The result text says `Nothing picked yet` at the start, and `You picked <color>` after a click, for example `You picked green`.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| The `<button>` inside `ColorButton` | `color-button` |
| Result text | `result` |

> 💡 **Hint:** in `App.js`, `<ColorButton key={color} color={color} onPick={setPicked} />`.

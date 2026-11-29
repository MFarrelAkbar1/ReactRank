# Lesson 3: Props

## The idea: pass data into a component

Components are reusable. **Props** are how a parent gives data to a child component, like arguments to a function:

```jsx
// components/Badge.js
export default function Badge({ label, color }) {
  return <span style={{ color }}>{label}</span>;
}

// App.js
<Badge label="New" color="green" />
<Badge label="Sale" color="red" />
```

- The parent writes props like HTML attributes: `label="New"`.
- The child receives one object and usually *destructures* it: `function Badge({ label, color })`.
- You can give a prop a **default value**: `function Badge({ label, color = "black" })`.

## Your task

**1. `components/Greeting.js`** (opens first)

Make `Greeting` use two props, `name` and `emoji`, and render:

```
Hello, <name>! <emoji>
```

- `<Greeting name="Andi" emoji="🎉" />` → `Hello, Andi! 🎉`
- If no `emoji` is given, use `👋`: `<Greeting name="Sari" />` → `Hello, Sari! 👋`

**2. `App.js`**

Render **three** greetings: for `Rani`, `Budi` and `Sari`. Pick any emoji you like, or leave it out.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| The `<p>` inside `Greeting` | `greeting` |

> 💡 **Hint:** `export default function Greeting({ name, emoji = "👋" }) { ... }`

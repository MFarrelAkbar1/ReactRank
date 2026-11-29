# Lesson 7: Rendering Lists

## The idea: `map()` turns data into elements

Data often comes as an array. Use the array's `.map()` method to turn every item into a piece of JSX:

```jsx
const colors = [
  { id: 1, name: "Red" },
  { id: 2, name: "Blue" },
];

<ul>
  {colors.map((color) => (
    <li key={color.id}>{color.name}</li>
  ))}
</ul>
```

- `map` calls your function once for every item and collects the results.
- Every item in a list needs a **`key`**: a value that is unique and stays the same for that item, like an `id`. React uses it to keep track of which item is which.

## Your task

`App.js` has an array of `fruits`. Right now only the first fruit is written out by hand.

1. Render **every** fruit as an `<li>` inside the `<ul>`, in the same order as the array.
2. Each `<li>` shows the emoji, a space, and the name: `🍎 Apple`.
3. Give each `<li>` a `key` using the fruit's `id`.
4. Below the list, show how many fruits there are: `4 fruits`. Use `fruits.length`, so it stays correct if the array changes.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| The `<ul>` | `fruit-list` |
| Each `<li>` | `fruit-item` |
| Fruit counter | `fruit-count` |

> 💡 **Hint:** `{fruit.emoji} {fruit.name}` puts a space between the two values.

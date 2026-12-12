# Lesson 9: Dynamic Styles

## The idea: styles can come from state

In JSX you style elements with two props:

```jsx
// className → a CSS class (it's "className", not "class")
<p className="warning">Careful!</p>

// style → an object; CSS names are written in camelCase
<p style={{ color: "red", fontSize: 20 }}>Big red text</p>
```

Both are normal JavaScript values, so they can change with state:

```jsx
<li className={isActive ? "item active" : "item"}>Home</li>
<div style={{ width: `${percent}%` }} />
```

- The outer `{ }` means "JavaScript here". The inner `{ }` is the style object.
- `` `${percent}%` `` is a *template string*: it turns `40` into `"40%"`.

## Your task

`App.js` shows a progress bar that never moves. Make it work:

1. **+10** adds 10 to the progress and **−10** takes 10 away.
2. Progress never goes below `0` or above `100`.
3. The bar's width follows the progress: at `30` the bar has `style={{ width: "30%" }}`.
4. The bar always has the class `bar`. At exactly `100` it also gets the class `complete` (`className="bar complete"`), which turns it green.
5. The label shows the progress, like `30%`.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| The bar (inner `<div>`) | `bar` |
| Progress label | `label` |
| −10 button | `minus-button` |
| +10 button | `plus-button` |

> 💡 **Hint:** `Math.min(progress + 10, 100)` never goes above 100. `Math.max(progress - 10, 0)` never goes below 0.

# Lesson 2: JavaScript Inside JSX

## The idea: curly braces `{ }`

Inside JSX, curly braces switch back to JavaScript. Whatever is inside them is calculated and shown on the page:

```jsx
const city = "Bandung";
const price = 25000;

return (
  <div>
    <p>I live in {city}</p>           {/* I live in Bandung */}
    <p>Two items cost {price * 2}</p> {/* Two items cost 50000 */}
    <p>{city.toUpperCase()}</p>       {/* BANDUNG */}
  </div>
);
```

You can put any JavaScript **expression** inside `{ }`: a variable, math, a function call, `array.length`...

## Your task

`App.js` already has three variables: `name`, `age` and `hobbies`. Show them on the page **using the variables**, not by typing the values by hand:

| `data-testid` | Should show |
|---|---|
| `name` | `Name: Rani` |
| `shout` | the name in capital letters: `RANI` |
| `next-age` | `Next year you will be 18` (calculate it from `age`) |
| `hobby-count` | `You have 3 hobbies` (use `hobbies.length`) |

Use a `<p>` for each one.

> 💡 **Hint:** `<p data-testid="name">Name: {name}</p>`. For capital letters, strings have a `.toUpperCase()` method.

**Try it:** after the tests pass, change `name` to your own name and watch the preview update everywhere.

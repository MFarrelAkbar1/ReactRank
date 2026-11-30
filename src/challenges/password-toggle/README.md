# Show / Hide Password

Build a password field with a button that shows or hides the password, plus a simple length hint.

## Requirements

1. A password input that starts **empty** and is **hidden** (`type="password"`).
2. A toggle button:
   - While hidden, its text is `Show` and the input has `type="password"`.
   - While shown, its text is `Hide` and the input has `type="text"`.
3. The typed text is kept when you toggle.
4. A hint below the input:
   - Empty password → no hint is rendered at all.
   - Fewer than 8 characters → `Too short`.
   - 8 characters or more → `Looks good`.

> 💡 You need two pieces of state: the password text and whether it is visible.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Password input | `password-input` |
| Toggle button | `toggle-visibility` |
| Hint | `password-hint` |

## Example

```
(start)            → hidden, button "Show", no hint
type "abc"         → hint "Too short"
click Show         → input type="text", button "Hide"
type "abcdefgh"    → hint "Looks good"
```

## Notes
- Edit `App.js`. The tests render `<App />`.

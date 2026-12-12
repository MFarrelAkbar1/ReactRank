# Lesson 10: Submitting Forms

## The idea: handle `onSubmit` on the `<form>`

Put your inputs inside a `<form>` and listen to `onSubmit`. Then the form is sent when the user clicks a submit button **or** presses Enter in an input.

```jsx
function handleSubmit(e) {
  e.preventDefault(); // stop the browser from reloading the page
  console.log("sent:", name);
}

<form onSubmit={handleSubmit}>
  <input value={name} onChange={(e) => setName(e.target.value)} />
  <button type="submit">Send</button>
</form>
```

- By default a browser **reloads the page** when a form is sent. `e.preventDefault()` stops that, so your React state survives.
- Put `onSubmit` on the `<form>`, not `onClick` on the button. Then Enter works too.

## Your task

Build a newsletter signup in `App.js`:

1. Sending the form must call `e.preventDefault()`.
2. Remove spaces at the start and end of the email first (`.trim()`).
3. If the email is empty or has no `@`, show the error `Please enter a valid email.` and keep the form on the page.
4. If the email is valid, **hide the form** and show `Thanks! We'll write to <email>.`, for example `Thanks! We'll write to sari@mail.com.`
5. Before the first submit, show neither the error nor the thank-you message.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| The `<form>` | `signup-form` |
| Email input | `email-input` |
| Subscribe button | `submit-button` |
| Error message | `error` |
| Thank-you message | `success` |

> 💡 **Hint:** you need two pieces of state: the email text, and either an error message or a "submitted" flag. `email.includes("@")` checks for the `@`.

# Lesson 8: Putting It Together

This is the last tutorial lesson. You will combine everything: **state**, **events**, a **controlled input**, **conditional text** and **lists**.

## One new idea: update arrays by making a new array

When state is an array, don't change it in place (`items.push(...)` ❌). React only re-renders when it gets a **new** array:

```jsx
// add an item at the end
setItems([...items, newItem]);

// remove the item with a certain id
setItems(items.filter((item) => item.id !== idToRemove));
```

- `[...items, newItem]` copies every old item into a new array and adds one more.
- `filter` builds a new array with only the items where the function returns `true`.

Each new item needs a unique `id` for its `key`. A simple counter outside the component works well:

```jsx
let nextId = 1;
// ...
setItems([...items, { id: nextId++, text: trimmed }]);
```

## Your task

Build a shopping list:

1. **Add**: type an item and click **Add** to add it to the end of the list.
   - Remove spaces at the start and end of the text first (`"  milk  "` → `"milk"`). Strings have a `.trim()` method.
   - If the text is empty (or only spaces), don't add anything.
   - Clear the input after adding.
2. **Remove**: every item has a **Remove** button that deletes that item only.
3. **Counter**: show `<n> items`, or `1 item` when there is exactly one.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Text input | `item-input` |
| Add button | `add-button` |
| Each item (`<li>`) | `list-item` |
| Item text (inside the `<li>`) | `item-text` |
| Remove button (inside the `<li>`) | `remove-button` |
| Counter | `item-count` |

## Example

```
(start)                    → 0 items
add "milk"                 → milk           · 1 item
add "  eggs  "             → milk, eggs     · 2 items
click Add with empty input → nothing changes
remove "milk"              → eggs           · 1 item
```

## What's next?

When you finish this lesson, you are ready for the **Easy** challenges. **Todo Filter** is a good next step: it is this shopping list plus checkboxes and filters.

# Lesson 13: Updating Items in a List

## The idea: `map` + spread to change one item

In Lesson 8 you **added** and **removed** items. To **change** an item, make a new array with `map`. Keep every item the same, except the one you want to change. That one becomes a **new object**:

```jsx
const [songs, setSongs] = useState([
  { id: 1, title: "Intro", liked: false },
  { id: 2, title: "Outro", liked: false },
]);

function toggleLike(id) {
  setSongs(
    songs.map((song) =>
      song.id === id ? { ...song, liked: !song.liked } : song
    )
  );
}
```

- `{ ...song, liked: !song.liked }` copies every field of `song` and then changes `liked`.
- Don't write `song.liked = true`. That changes the old object, and React may not re-render.

## Your task

`App.js` shows a morning checklist, but the checkboxes don't work yet.

1. Clicking a checkbox toggles that task's `done` value, and only that task's.
2. A task that is done gets the class `done` on its `<li>`, which crosses it out.
3. The counter shows `<done> of <total> done`, for example `2 of 4 done`.
4. **Clear done** removes every task that is done (recap from Lesson 8: `filter`).

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Each task (`<li>`) | `task` |
| Checkbox (inside the `<li>`) | `task-checkbox` |
| Counter | `done-count` |
| Clear done button | `clear-button` |

> 💡 **Hint:** `tasks.filter((t) => t.done).length` counts the tasks that are done.

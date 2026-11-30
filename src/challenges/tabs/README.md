# Tabs

Build a tab bar. Clicking a tab shows its content. Only **one** tab's content is shown at a time.

The tabs are already in `App.js` in the `TABS` array.

## Requirements

1. Render one **tab button** per item in `TABS`, showing its `label`.
2. The **first** tab is active when the page loads.
3. Clicking a tab makes it active and shows **only** its `content`.
   - Content of inactive tabs must **not be rendered** at all.
4. The active tab button has `aria-selected="true"`; the others have `aria-selected="false"`.

> 💡 One piece of state holding the active tab's `id` is enough.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Each tab button | `tab` |
| The visible content | `tab-panel` |

## Example

```
(start)            → "Home" active, home content shown
click "Profile"    → "Profile" active, profile content shown
```

## Notes
- Edit `App.js`. The tests render `<App />`.
- Keep the `TABS` array as it is.

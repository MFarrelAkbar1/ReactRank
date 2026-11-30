# Star Rating

Build a 5-star rating widget.

## Requirements

1. Render **5** star buttons. No star is filled when the page loads.
2. Clicking star number *N* sets the rating to *N*. Stars **1 to N** are filled, the rest are empty.
   - A filled star shows `★`, an empty star shows `☆`.
   - A filled star has `aria-pressed="true"`, an empty one `aria-pressed="false"`.
3. Show a label with the rating: `No rating yet` at the start, otherwise `3 / 5` (for a rating of 3).
4. Clicking the star that is **already** the current rating clears it (back to 0).
5. A **Reset** button sets the rating back to 0.

> 💡 Store a single number. Each star can decide if it's filled by comparing its position to the rating.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Each star button | `star` |
| Rating label | `rating-label` |
| Reset button | `reset` |

## Example

```
(start)          → ☆☆☆☆☆  No rating yet
click star 3     → ★★★☆☆  3 / 5
click star 5     → ★★★★★  5 / 5
click star 5     → ☆☆☆☆☆  No rating yet
```

## Notes
- Edit `App.js`. The tests render `<App />`.

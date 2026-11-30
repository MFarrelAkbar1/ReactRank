# Tip Calculator

Build a small calculator that shows the tip and the total for a restaurant bill.

## Requirements

1. A **bill** number input. It starts **empty**.
2. Three tip buttons: **10%**, **15%** and **20%**. **15%** is selected when the page loads.
3. Show the **tip** and the **total** (bill + tip), always with **2 decimals** and a `$` sign, e.g. `$4.50`.
4. When the bill is empty, the tip and total show `$0.00`.
5. The selected tip button has `aria-pressed="true"`; the other buttons have `aria-pressed="false"`.

> 💡 Only the bill text and the selected percentage need to be state. The tip and total can be **calculated** while rendering. `number.toFixed(2)` gives you 2 decimals.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Bill input | `bill-input` |
| Tip buttons | `tip-10`, `tip-15`, `tip-20` |
| Tip amount | `tip-amount` |
| Total | `total-amount` |

## Example

```
(start)              → tip $0.00, total $0.00
type 30              → tip $4.50, total $34.50
click 20%            → tip $6.00, total $36.00
```

## Notes
- Edit `App.js`. The tests render `<App />`.

# Lesson 12: Lifting State Up

## The idea: share state through the closest common parent

Each component has its own state, and other components can't read it. When **two** components need the same data, move the state **up** to their parent. The parent then:

- passes the **value** down as a prop, and
- passes a **function** that changes it (the trick from Lesson 11).

```jsx
// Before: each Light keeps its own state, so App can't see it
function Light() {
  const [on, setOn] = useState(false);
  ...
}

// After: App owns the state, Light just shows it
function Light({ on, onToggle }) {
  return <button onClick={onToggle}>{on ? "On" : "Off"}</button>;
}

function App() {
  const [kitchen, setKitchen] = useState(false);
  const [garden, setGarden] = useState(false);
  return (
    <>
      <Light on={kitchen} onToggle={() => setKitchen(!kitchen)} />
      <Light on={garden} onToggle={() => setGarden(!garden)} />
      {kitchen && garden && <p>All lights on!</p>}
    </>
  );
}
```

## Your task

Right now each `TeamScore` keeps its own score. The +1 buttons work, but `App` can't tell who is winning and can't reset the scores.

**1. `components/TeamScore.js`** (opens first)

Remove the state from `TeamScore`. It now gets three props:
- `name`: the team name
- `score`: the number to show
- `onScore`: a function to call when **+1** is clicked

**2. `App.js`**

- Keep both scores in `App`, starting at `0`.
- Render `TeamScore` for `Red` and `Blue` (in that order) and pass the props.
- The leader text says `It's a tie`, `Red is winning` or `Blue is winning`.
- **Reset** sets both scores back to `0`.

## Required `data-testid`s

| Element | `data-testid` |
|---|---|
| Team name (inside `TeamScore`) | `team-name` |
| Team score (inside `TeamScore`) | `team-score` |
| +1 button (inside `TeamScore`) | `score-button` |
| Leader text | `leader` |
| Reset button | `reset-button` |

> 💡 **Hint:** in `App.js`, `<TeamScore name="Red" score={red} onScore={() => setRed(red + 1)} />`.

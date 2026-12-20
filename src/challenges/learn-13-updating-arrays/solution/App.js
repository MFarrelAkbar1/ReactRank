import { useState } from "react";
import "./styles.css";

const INITIAL_TASKS = [
  { id: 1, text: "Wake up", done: false },
  { id: 2, text: "Brush teeth", done: false },
  { id: 3, text: "Make breakfast", done: false },
  { id: 4, text: "Pack bag", done: false },
];

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  function toggleTask(id) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  function clearDone() {
    setTasks(tasks.filter((task) => !task.done));
  }

  const doneCount = tasks.filter((task) => task.done).length;

  return (
    <div className="app">
      <h1>Morning checklist</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} data-testid="task" className={task.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                data-testid="task-checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />{" "}
              {task.text}
            </label>
          </li>
        ))}
      </ul>
      <p data-testid="done-count">
        {doneCount} of {tasks.length} done
      </p>
      <button data-testid="clear-button" onClick={clearDone}>
        Clear done
      </button>
    </div>
  );
}

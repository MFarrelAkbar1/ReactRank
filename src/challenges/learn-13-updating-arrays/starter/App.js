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
    // TODO: flip `done` for the task with this id (hint: map + spread)
  }

  function clearDone() {
    // TODO: keep only the tasks that are not done
  }

  return (
    <div className="app">
      <h1>Morning checklist</h1>
      <ul>
        {tasks.map((task) => (
          // TODO: add the "done" class when the task is done
          <li key={task.id} data-testid="task">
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
      {/* TODO: count the tasks that are done */}
      <p data-testid="done-count">0 of 4 done</p>
      <button data-testid="clear-button" onClick={clearDone}>
        Clear done
      </button>
    </div>
  );
}

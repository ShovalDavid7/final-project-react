
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import TaskItem from "./components/TaskItem";
import Filters from "./components/Filters";
import AddTask from "./components/AddTask";

function App() {
  const [newTask, setNewTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    if (!saved) {
      return [
        { id: 1, text: "Example task", done: false },
        { id: 2, text: "Another task", done: false },
      ];
    }
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  function addTask() {
    const text = newTask.trim();
    if (!text) return;

    const task = { id: Date.now(), text, done: false };
    setTasks([task, ...tasks]);
    setNewTask("");
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function startEdit(task) {
    setEditingId(task.id);
    setEditText(task.text);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText("");
  }

  function saveEdit(id) {
    const text = editText.trim();
    if (!text) return;

    setTasks(tasks.map((t) => (t.id === id ? { ...t, text } : t)));
    setEditingId(null);
    setEditText("");
  }

  function clearCompleted() {
    setTasks(tasks.filter((t) => !t.done));
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filter === "active") return !t.done;
      if (filter === "completed") return t.done;
      return true;
    });
  }, [tasks, filter]);

  const activeCount = tasks.filter((t) => !t.done).length;
  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <AddTask newTask={newTask} setNewTask={setNewTask} addTask={addTask} />

      <Filters filter={filter} setFilter={setFilter} />

      <ul className="list">
        {visibleTasks.map((t) => (
          <TaskItem
            key={t.id}
            task={t}
            editingId={editingId}
            editText={editText}
            setEditText={setEditText}
            startEdit={startEdit}
            cancelEdit={cancelEdit}
            saveEdit={saveEdit}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))}
      </ul>

      <div className="footerRow">
        <div className="counter">Active tasks: {activeCount}</div>

        <button
          className="clearBtn"
          onClick={clearCompleted}
          disabled={completedCount === 0}
          title="Remove all completed tasks"
        >
          Clear Completed ({completedCount})
        </button>
      </div>

      <div className="smallNote">Use the Done button to complete a task</div>
    </div>
  );
}

export default App;

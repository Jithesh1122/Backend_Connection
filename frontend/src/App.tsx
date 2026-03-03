import { useEffect, useState } from "react";
import "./style.css";

type Task = {
  id: number;
  title: string;
  category: string;
  status: "pending" | "done";
};

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const loadTasks = async () => {
    const response = await fetch(API_URL);
    const data = (await response.json()) as Task[];
    setTasks(data);
  };

  useEffect(() => {
    loadTasks().catch(() => {
      setMessage("Could not connect to backend");
    });
  }, []);

  const handleAddTask = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, category })
    });

    const result = (await response.json()) as { message: string };

    if (!response.ok) {
      setMessage(result.message || "Unable to add task");
      return;
    }

    setMessage(result.message);
    setTitle("");
    setCategory("");
    await loadTasks();
  };

  const handleToggle = async (id: number) => {
    await fetch(`${API_URL}/${id}/toggle`, { method: "PATCH" });
    await loadTasks();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setMessage("Task deleted successfully");
    await loadTasks();
  };

  return (
    <main className="container">
      <h1 className="title">Task Progress Tracker</h1>
      <p className="subtitle">Frontend + Backend Connection Demo</p>

      <form onSubmit={handleAddTask} className="form-row">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button type="submit" className="primary-btn">
          Add Task
        </button>
      </form>

      {message ? <p className="message">{message}</p> : null}

      <h2 className="section-title">Task List ({tasks.length})</h2>

      <section className="list">
        {tasks.map((task) => (
          <article key={task.id} className="card">
            <h3>{task.title}</h3>
            <p>Category: {task.category}</p>
            <p>
              Status: <span className={`status ${task.status}`}>{task.status}</span>
            </p>
            <button type="button" className="toggle-btn" onClick={() => handleToggle(task.id)}>
              Toggle Status
            </button>
            <button type="button" className="delete-btn" onClick={() => handleDelete(task.id)}>
              Delete
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;

import { useEffect, useState } from "react";
import { apiAddTodo, apiDeleteTodo, apiGetTodos, apiProtected, apiToggleTodo } from "./api";
import { AuthState, Todo } from "./types";

interface Props {
  auth: AuthState;
  onLogout: () => void;
}

export default function TodoPage({ auth, onLogout }: Props) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newText, setNewText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Verify token, then load todos
    apiProtected(auth.token)
      .then(() => apiGetTodos(auth.token))
      .then(setTodos)
      .catch(() => { setError("Session expired."); onLogout(); })
      .finally(() => setLoading(false));
  }, [auth.token, onLogout]);

  async function addTodo() {
    if (!newText.trim()) return;
    const todo = await apiAddTodo(auth.token, newText.trim());
    setTodos((prev) => [...prev, todo]);
    setNewText("");
  }

  async function toggleTodo(id: string) {
    const updated = await apiToggleTodo(auth.token, id);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function deleteTodo(id: string) {
    await apiDeleteTodo(auth.token, id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  if (loading) return <div className="center">Loading...</div>;

  return (
    <div className="todo-container">
      <header>
        <h1>Hello, {auth.username}</h1>
        <button onClick={onLogout}>Logout</button>
      </header>

      {error && <p className="error">{error}</p>}

      <div className="add-row">
        <input
          placeholder="New task..."
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {todos.length === 0 && <p className="empty">No tasks yet.</p>}

      <ul>
        {todos.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <span onClick={() => toggleTodo(t.id)}>{t.text}</span>
            <button onClick={() => deleteTodo(t.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

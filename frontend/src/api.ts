const BASE = "http://localhost:5000";

function authHeaders(token: string): HeadersInit {
  return { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
}

export async function apiRegister(username: string, password: string) {
  const res = await fetch(`${BASE}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Registration failed");
  return data;
}

export async function apiLogin(username: string, password: string) {
  const res = await fetch(`${BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Login failed");
  return data as { token: string; username: string };
}

export async function apiProtected(token: string) {
  const res = await fetch(`${BASE}/protected`, { headers: authHeaders(token) });
  if (res.status === 401) throw new Error("Unauthorized");
  return res.json();
}

export async function apiGetTodos(token: string) {
  const res = await fetch(`${BASE}/todos`, { headers: authHeaders(token) });
  return res.json();
}

export async function apiAddTodo(token: string, text: string) {
  const res = await fetch(`${BASE}/todos`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ text }),
  });
  return res.json();
}

export async function apiToggleTodo(token: string, id: string) {
  const res = await fetch(`${BASE}/todos/${id}`, {
    method: "PATCH",
    headers: authHeaders(token),
  });
  return res.json();
}

export async function apiDeleteTodo(token: string, id: string) {
  await fetch(`${BASE}/todos/${id}`, { method: "DELETE", headers: authHeaders(token) });
}

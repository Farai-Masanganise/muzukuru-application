import { useState } from "react";
import AuthPage from "./AuthPage";
import TodoPage from "./TodoPage";
import { AuthState } from "./types";
import "./index.css";

function getSavedAuth(): AuthState | null {
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  return token && username ? { token, username } : null;
}

export default function App() {
  const [auth, setAuth] = useState<AuthState | null>(getSavedAuth);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setAuth(null);
  }

  return auth ? (
    <TodoPage auth={auth} onLogout={handleLogout} />
  ) : (
    <AuthPage onAuth={setAuth} />
  );
}

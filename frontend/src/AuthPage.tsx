import { useState } from "react";
import { apiLogin, apiRegister } from "./api";
import { AuthState } from "./types";

interface Props {
  onAuth: (auth: AuthState) => void;
}

export default function AuthPage({ onAuth }: Props) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        await apiRegister(username, password);
        setMode("login");
        setError("Registered! Please log in.");
      } else {
        const data = await apiLogin(username, password);
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        onAuth(data);
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <h1>To-Do App</h1>
      <h2>{mode === "login" ? "Login" : "Register"}</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />

      {error && <p className="error">{error}</p>}

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "..." : mode === "login" ? "Login" : "Register"}
      </button>

      <p>
        {mode === "login" ? "No account? " : "Have an account? "}
        <button
          className="link-btn"
          onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
        >
          {mode === "login" ? "Register" : "Login"}
        </button>
      </p>
    </div>
  );
}

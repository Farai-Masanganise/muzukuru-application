"""
Simple To-Do App Backend
"""
import logging
import secrets
from functools import wraps

from werkzeug.security import generate_password_hash, check_password_hash
from flask import Flask, jsonify, request
from flask_cors import CORS

# ── Logging ──────────────────────────────────────────────────────────────────
logging.basicConfig(
    filename="app.log",
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)
logger = logging.getLogger(__name__)

# ── App setup ─────────────────────────────────────────────────────────────────
app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

# In-memory stores
users: dict[str, str] = {}          # username -> hashed password
tokens: dict[str, str] = {}         # token -> username
todos: dict[str, list] = {}         # username -> list of todo dicts


# ── Auth helper ───────────────────────────────────────────────────────────────
def require_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth = request.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return jsonify({"error": "Missing token"}), 401
        token = auth.split(" ", 1)[1]
        username = tokens.get(token)
        if not username:
            return jsonify({"error": "Invalid token"}), 401
        return f(*args, username=username, **kwargs)
    return decorated


# ── Routes ────────────────────────────────────────────────────────────────────
@app.post("/register")
def register():
    data = request.get_json(silent=True) or {}
    username = data.get("username", "").strip()
    password = data.get("password", "")
    if not username or not password:
        return jsonify({"error": "username and password required"}), 400
    if username in users:
        return jsonify({"error": "Username taken"}), 409
    hashed_password = generate_password_hash(password)
    users[username] = hashed_password
    todos[username] = []
    logger.info("Registered user: %s", username)
    return jsonify({"message": "Registered successfully"}), 201


@app.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    username = data.get("username", "").strip()
    password = data.get("password", "")
    
    stored_hash = users.get(username)
    if not stored_hash or not check_password_hash(stored_hash, password):
        logger.warning("Failed login for: %s", username)
        return jsonify({"error": "Invalid credentials"}), 401
    token = secrets.token_hex(32)
    tokens[token] = username
    logger.info("Login: %s", username)
    return jsonify({"token": token, "username": username})


@app.get("/protected")
@require_auth
def protected(username: str):
    return jsonify({"message": f"Hello {username}", "username": username})


@app.get("/todos")
@require_auth
def get_todos(username: str):
    return jsonify(todos.get(username, []))


@app.post("/todos")
@require_auth
def add_todo(username: str):
    data = request.get_json(silent=True) or {}
    text = data.get("text", "").strip()
    if not text:
        return jsonify({"error": "text required"}), 400
    todo = {"id": secrets.token_hex(8), "text": text, "done": False}
    todos.setdefault(username, []).append(todo)
    return jsonify(todo), 201


@app.patch("/todos/<todo_id>")
@require_auth
def toggle_todo(username: str, todo_id: str):
    for todo in todos.get(username, []):
        if todo["id"] == todo_id:
            todo["done"] = not todo["done"]
            return jsonify(todo)
    return jsonify({"error": "Not found"}), 404


@app.delete("/todos/<todo_id>")
@require_auth
def delete_todo(username: str, todo_id: str):
    lst = todos.get(username, [])
    todos[username] = [t for t in lst if t["id"] != todo_id]
    return jsonify({"message": "Deleted"})


if __name__ == "__main__":
    app.run(port=5000, debug=True)

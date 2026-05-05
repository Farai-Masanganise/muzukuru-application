# muzukuru-application Full Stack Todo App
Competency test for applying on attachement:
A simple full-stack Todo application demonstrating authentication, protected routes, and API integration.

## Features

- User registration and login
- Token-based authentication
- Protected routes
- React frontend with:
  - Login and register forms
  - Protected page
  - Logout functionality
  - Loading states and error handling
- CORS enabled for localhost
- Logging to file
- Frontend and backend integration

## Tech Stack

### Backend
- Python
- FastAPI
- Uvicorn

### Frontend
- React
- TypeScript
- Fetch or Axios


---

## Quick Start

### 1. Run Backend

Backend runs on: http://localhost:8000

---

### 2. Run Frontend

Frontend runs on: http://localhost:3000

---

## Backend Overview

- Uses FastAPI to define API endpoints
- Stores users in an in-memory dictionary (demo purpose)
- Hashes passwords before saving
- Provides:
  - `/register` – create a new user
  - `/login` – authenticate and return token
  - `/protected` – requires valid token
- Validates tokens from the `Authorization` header
- Logs activity to `app.log`
- Enables CORS for `localhost:3000`

---

## Frontend Overview

- Built with React and TypeScript
- Handles authentication flow:
  - Stores token in `localStorage`
  - Sends token in API requests
- Includes:
  - Login page
  - Registration page
  - Protected page
- Redirects unauthenticated users to login
- Uses loading states and displays errors for failed requests

---

## Authentication Flow

1. User registers via `/register`
2. User logs in via `/login`
3. Backend returns a token
4. Frontend stores token in `localStorage`
5. Requests include the token in the Authorization header:  Authorization: Bearer <token>
6. Backend validates token
7. Protected data is returned

---

## Limitations

- In-memory storage (data resets on restart)
- Simple token implementation (not JWT)
- Minimal input validation
- No database integration

---

## Roadmap

### Backend
- Replace in-memory storage with SQLite or PostgreSQL
- Implement JWT authentication with expiration
- Add bcrypt password hashing
- Add validation and structured error handling
- Introduce refresh tokens and session management
- Use environment variables for secrets

### Frontend
- Add React Router for navigation
- Improve UI/UX styling
- Add form validation
- Handle token expiration and edge cases
- Improve global state handling

### General
- Add unit and integration tests
- Deploy backend and frontend
- Improve security practices

### Features
- Implement full Todo functionality (CRUD)
- Store user-specific tasks
- Add persistent data storage

---

## License

MIT

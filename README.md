# muzukuru-application Full Stack Todo App
Competency test for applying on attachement:
A simple full-stack Todo application demonstrating authentication, protected routes, and API integration.

## Structure

```
todo-app/
├── backend/
│   ├── app.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── AuthPage.tsx
    │   ├── TodoPage.tsx
    │   ├── api.ts
    │   ├── types.ts
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    └── tsconfig.json
```

## Running locally

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py          # runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev            # runs on http://localhost:3000
```

## API endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /register | yes | Create account |
| POST | /login | yes | Get token |
| GET | /protected | Bearer | Verify session |
| GET | /todos | Bearer | List todos |
| POST | /todos | Bearer | Add todo |
| PATCH | /todos/:id | Bearer | Toggle done |
| DELETE | /todos/:id | Bearer | Delete todo |

## Notes
- Tokens and users are stored in memory (restart clears them).
- Simple Password Hashing.
- Logs written to `backend/app.log`.

---
## Screenshots

### Login Page
![Login Page](./screenshots/login.png)

### Todo Page
![Todo Page](./screenshots/todos.png)


## License

MIT

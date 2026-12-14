# PyQuest — Learn Python. Play. Level Up.

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite%20%2B%20Tailwind-16A36A?style=flat-square)
![Python](https://img.shields.io/badge/Backend-Python%20Flask-172B4D?style=flat-square)
![Storage](https://img.shields.io/badge/Storage-Browser%20LocalStorage-FFC857?style=flat-square)
![License](https://img.shields.io/badge/Database-None%20Required-blue?style=flat-square)

**PyQuest** is an interactive, Duolingo-inspired Python learning game built with **React + Vite + Tailwind CSS** on the frontend and a **simple Python Flask** REST API on the backend. Student progress (XP, completed lessons, levels, streaks, daily goals, and achievements) is saved directly in **browser LocalStorage** — no database required.

---

## Key Features

- **7 Beginner Python Units (14 Lessons, 42 Questions):** Python Basics, Variables & Data Types, Operators, Conditional Statements, Loops, Lists, and Functions.
- **5 Interactive Exercise Types:** Multiple Choice, Fill in the Blank, True/False, Predict the Output, and Arrange Code Blocks.
- **Meet Pip (Animated Learning Companion):** A custom inline-SVG & pure-CSS animated Python teacher character (fair-skinned human girl with pastel mint hijab, stylish round glasses, and butter-yellow dress) supporting **12 expressive animation states**: `idle`, `greeting`, `happy`, `correct`, `wrong`, `thinking`, `learning`, `celebrating`, `levelup`, `sleeping`, `pointing`, and `encouraging`.
- **Gamification System:** `+10 XP` per correct answer, `+20 bonus XP` per lesson, `+50 bonus XP` per completed unit, 5 student levels (*Python Beginner* → *Python Champion*), daily XP goal, 7-day activity chart, daily streak counter, and 7 auto-unlocking achievements.
- **Real Server-Side Answer Validation:** React sends student answers to Flask via `fetch()`, and Python validates them and returns instant feedback and explanations.
- **No Database:** Progress is stored locally in `localStorage` under `pyquest_progress_v1` (note: progress stays in that browser and is not synced across devices).

---

## Technologies Used

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, React Router 6, Lucide React icons
- **Backend:** Python 3.12, Flask 3.1, Flask-CORS, Gunicorn
- **Persistence:** Browser `localStorage`

---

## Project Structure

```text
PyQuest/
├── backend/
│   ├── app.py              # Minimal Flask REST API & answer validation (124 lines)
│   ├── questions.py        # 7 Python units, 14 lessons, 42 questions, 7 achievements
│   └── requirements.txt    # Flask, Flask-CORS, Gunicorn
├── frontend/
│   ├── src/
│   │   ├── components/     # Navbar, Sidebar, Mascot, MascotShowcase, CodeBlock, QuestionCard, etc.
│   │   ├── pages/          # Landing, Dashboard, Learning Path, Lesson, Quiz, Achievements
│   │   ├── data/api.js     # fetch() wrappers using VITE_API_BASE_URL
│   │   ├── hooks/useProgress.js  # LocalStorage progress, XP, levels, streaks, achievements
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example        # Production API URL template
│   ├── package.json
│   ├── vercel.json         # SPA rewrite rules for Vercel
│   └── vite.config.js      # Local /api proxy to http://127.0.0.1:5000
├── render.yaml             # Render Blueprint for Flask backend
├── .gitignore
├── README.md
└── UNIVERSITY_DISCUSSION_GUIDE.md
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Confirms the Flask backend is running |
| `GET` | `/api/lessons` | Returns all 7 units and 14 lesson summaries |
| `GET` | `/api/lessons/<id>` | Returns a lesson's explanation, example, and questions (answers hidden) |
| `GET` | `/api/quiz` | Returns 8 random challenge questions across all units |
| `POST` | `/api/submit-answer` | Validates `{ questionId, answer }` and returns `{ correct, correctAnswer, explanation, xpReward }` |
| `GET` | `/api/achievements` | Returns all 7 achievement definitions |

---

## How to Run Locally on Windows

Open **two** PowerShell terminals:

### Terminal 1 — Start the Python Flask Backend
```powershell
cd backend
python -m pip install -r requirements.txt
python app.py
```
The Flask API runs on `http://127.0.0.1:5000` (verify at `http://127.0.0.1:5000/api/health`).

### Terminal 2 — Start the React Vite Frontend
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Deployment

- **Backend (Render):** Uses `render.yaml` (`rootDir: backend`, `buildCommand: pip install -r requirements.txt`, `startCommand: gunicorn app:app`). Set `ALLOWED_ORIGINS` to your deployed frontend URL.
- **Frontend (Vercel):** Uses `frontend` as root directory (`npm run build`, output `dist`), with `VITE_API_BASE_URL` set to your deployed backend URL (e.g. `https://your-backend.onrender.com/api`).

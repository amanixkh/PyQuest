# PyQuest — University Discussion Guide

This guide explains every part of **PyQuest** in simple, beginner-friendly language so you can confidently present and answer questions from your professor.

---

## Part 1: Core Concepts Explained Simply

### 1. What is PyQuest?
PyQuest is an educational web game that teaches Python programming to beginners. Inspired by Duolingo, it breaks Python into 7 short units with interactive questions, instant feedback, XP points, levels, streaks, and badges.

### 2. What is React and why is it used?
React is a JavaScript library for building user interfaces using reusable building blocks called **components** (like `Navbar`, `QuestionCard`, and `CodeBlock`). We use React because it updates the screen smoothly without reloading the page when a student answers a question or earns XP.

### 3. What is Python Flask?
Flask is a lightweight Python web framework used to build our backend server. We chose Flask because it is simple, uses plain Python functions and dictionaries, and lets us expose REST API endpoints in just ~120 lines of code.

### 4. What is an API?
An API (Application Programming Interface) is a messenger between the frontend (React) and the backend (Flask). React sends an HTTP request (like "validate this answer"), and Flask sends back a structured JSON response (like `{"correct": true, "xpReward": 10}`).

### 5. How does React communicate with Flask?
React uses the browser's built-in `fetch()` function (in `frontend/src/data/api.js`) to send `GET` and `POST` HTTP requests to `/api/...`. Vite's proxy (`vite.config.js`) forwards `/api` requests to the Flask server running on `http://127.0.0.1:5000`.

### 6. What is LocalStorage?
`localStorage` is a small key-value storage space built into every modern web browser. It saves text data (JSON) on the user's computer so that XP, streaks, and completed lessons remain saved even after refreshing or closing the browser. *(Note: Because it is stored in the browser, progress is not synchronized across different devices.)*

### 7. How is student progress saved?
Our custom React hook (`frontend/src/hooks/useProgress.js`) keeps the student's progress in React state and automatically saves it as a JSON string under the key `"pyquest_progress_v1"` in `localStorage` whenever XP, lessons, or achievements change. It also safely falls back to default values if `localStorage` is empty or corrupted.

### 8. How are XP points calculated?
- **+10 XP** for each correct answer.
- **+20 bonus XP** when completing a lesson for the first time.
- **+50 bonus XP** when completing all lessons in a unit.
- Duplicate rewards are prevented: if a student replays an already-completed lesson, they enter **Practice Mode** and cannot farm extra lesson/unit XP.

### 9. How does answer validation work?
When a student clicks **Check Answer**, React sends the `questionId` and the student's `answer` to `POST /api/submit-answer`. Flask looks up the question in `questions.py`, compares the student's answer with the expected answer using simple `if/else` logic, and returns `{ correct, correctAnswer, explanation, xpReward }` as JSON.

### 10. Why was a database not needed?
The curriculum (lessons, questions, and achievements) is fixed educational content stored cleanly in Python lists and dictionaries (`questions.py`). Student progress is for a single demo student in the browser, so `localStorage` handles persistence without needing SQLite, MySQL, or MongoDB.

---

## Part 2: Python Files & Functions Explained

### File 1: `backend/questions.py`
Contains two simple Python lists of dictionaries:
- `UNITS`: A list of 7 unit dictionaries. Each unit has `lessons`, and each lesson has `explanation`, `codeExample`, and `questions`.
- `ACHIEVEMENTS`: A list of 7 achievement dictionaries defining badge titles, descriptions, and unlock conditions.

### File 2: `backend/app.py`
Contains the Flask application, CORS setup (`CORS(app)`), and helper/route functions:
- `find_lesson_by_id(lesson_id)`: Loops through `UNITS` and returns the matching lesson and its unit.
- `find_question_by_id(question_id)`: Loops through all units and lessons to find one question by its ID.
- `hide_question_answer(question)`: Copies a question dictionary **without** the `answer` or `explanation` so the frontend cannot cheat and must validate through the backend.
- `health_check()` (`GET /api/health`): Returns `{"status": "ok"}` to confirm the server is running.
- `get_lessons()` (`GET /api/lessons`): Returns all 7 units and lesson summaries.
- `get_lesson_detail(lesson_id)` (`GET /api/lessons/<id>`): Returns one lesson's explanation, code example, and sanitized questions.
- `get_quiz_questions()` (`GET /api/quiz`): Randomly picks 8 questions across all units for the Quiz Arena.
- `submit_answer()` (`POST /api/submit-answer`): Validates the student's answer against `questions.py` and returns JSON feedback + XP reward.
- `get_achievements()` (`GET /api/achievements`): Returns all 7 achievement definitions.

---

## Part 3: Example GET and POST Requests

### Example GET Request (`GET /api/health`)
**Request:** `GET http://127.0.0.1:5000/api/health`  
**Response (JSON):**
```json
{
  "status": "ok",
  "message": "PyQuest Flask backend is running!"
}
```

### Example POST Request (`POST /api/submit-answer`)
**Request Body (JSON):**
```json
{
  "questionId": "q1_1_1",
  "answer": "print()"
}
```
**Response (JSON):**
```json
{
  "correct": true,
  "correctAnswer": "print()",
  "explanation": "In Python, the built-in print() function outputs text or values to the screen.",
  "xpReward": 10
}
```

---

## Part 4: 15+ Potential Professor Discussion Questions & Answers

1. **Q: Why did you separate the project into `frontend/` and `backend/`?**  
   **A:** Separating the UI (React) from the logic/data (Flask) is standard modern web architecture. It keeps code organized and lets React talk to Python over clean REST APIs.

2. **Q: What happens when a user refreshes the page? Do they lose their XP?**  
   **A:** No. All XP, streaks, completed lessons, and badges are saved in browser `localStorage` and restored automatically when the app loads.

3. **Q: Why didn't you use a database like SQLite or MySQL?**  
   **A:** Our project requirements specified no database. Since the lessons are static Python dictionaries and student progress is stored locally in `localStorage`, a database would add unnecessary setup and complexity.

4. **Q: Could a student cheat by looking at the correct answer in the browser network tab?**  
   **A:** No! Our Flask function `hide_question_answer()` strips the `answer` field before sending questions to React. Answers are only checked on the server when `POST /api/submit-answer` is called.

5. **Q: Does your backend execute Python code written by users?**  
   **A:** No, for security reasons we do not execute arbitrary user code (`exec`/`eval`). Instead, we validate answers against predefined expected answers in `questions.py`.

6. **Q: How do you prevent a student from replaying Lesson 1 over and over to get infinite XP?**  
   **A:** In `useProgress.js`, `completeLesson()` checks if `lessonId` is already in `completedLessons`. If it is, the lesson runs in Practice Mode and awards `0` duplicate XP.

7. **Q: How does the level system work?**  
   **A:** `getLevelInfo(xp)` in `useProgress.js` checks the student's total XP against 5 thresholds: Level 1 (0 XP), Level 2 (100 XP), Level 3 (250 XP), Level 4 (450 XP), and Level 5 (700+ XP).

8. **Q: How are achievements unlocked?**  
   **A:** `evaluateAchievements()` runs automatically whenever XP or completed lessons update, checking conditions like `xp >= 100`, `streak >= 3`, or completing specific units (Unit 1, Unit 5, Unit 7).

9. **Q: How does the streak counter know if a day was consecutive?**  
   **A:** We store `lastActiveDate` in `YYYY-MM-DD` format. When the student earns XP on a new day, we check if `lastActiveDate` equals yesterday's date; if yes, `streak` increases by 1, otherwise it resets to 1.

10. **Q: Why did you use `flask-cors`?**  
    **A:** Browsers block requests between different ports (like Vite on `5173` and Flask on `5000`) by default. `CORS(app)` allows our React frontend to safely communicate with Flask.

11. **Q: What is Vite and why use it instead of Create React App?**  
    **A:** Vite is a modern, much faster frontend build tool that starts the development server in milliseconds and supports proxying `/api` calls directly to Flask.

12. **Q: How did you make the UI responsive for mobile devices?**  
    **A:** We used Tailwind CSS responsive classes (`sm:`, `md:`, `lg:`), a collapsible layout where the desktop sidebar turns into a bottom navigation bar on mobile, and flexible grid cards.

13. **Q: What are the 5 exercise types supported in Lesson Mode?**  
    **A:** Multiple Choice, Fill in the Blank, True or False, Predict the Output, and Arrange Code Blocks.

14. **Q: What happens if `localStorage` data gets corrupted or deleted?**  
    **A:** `loadProgressSafely()` wraps `JSON.parse()` in a `try/catch` block and validates array fields, safely resetting to `DEFAULT_PROGRESS` if anything is invalid.

15. **Q: How would you scale PyQuest in the future if you wanted multi-device sync?**  
    **A:** We could add user login and replace `localStorage` with a database (like PostgreSQL) behind Flask endpoints to store each user's progress on the server.

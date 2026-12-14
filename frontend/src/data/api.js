// In development the Vite proxy forwards "/api" to Flask on port 5000.
// In production set VITE_API_BASE_URL to the deployed backend, e.g. https://pyquest-api.onrender.com/api
const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error("Backend is not reachable");
  return res.json();
}

export async function fetchLessons() {
  const res = await fetch(`${API_BASE}/lessons`);
  if (!res.ok) throw new Error("Failed to load lessons");
  return res.json();
}

export async function fetchLessonById(lessonId) {
  const res = await fetch(`${API_BASE}/lessons/${lessonId}`);
  if (!res.ok) throw new Error("Lesson not found");
  return res.json();
}

export async function fetchQuizQuestions() {
  const res = await fetch(`${API_BASE}/quiz`);
  if (!res.ok) throw new Error("Failed to load quiz questions");
  return res.json();
}

export async function submitAnswer(questionId, answer) {
  const res = await fetch(`${API_BASE}/submit-answer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ questionId, answer }),
  });
  if (!res.ok) throw new Error("Failed to validate answer");
  return res.json();
}

export async function fetchAchievements() {
  const res = await fetch(`${API_BASE}/achievements`);
  if (!res.ok) throw new Error("Failed to load achievements");
  return res.json();
}

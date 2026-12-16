const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, errorMessage, options) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) throw new Error(errorMessage);
  return res.json();
}

export const fetchLessons = () => request("/lessons", "Failed to load lessons");
export const fetchLessonById = (id) => request(`/lessons/${id}`, "Lesson not found");
export const fetchQuizQuestions = () => request("/quiz", "Failed to load quiz questions");
export const fetchAchievements = () => request("/achievements", "Failed to load achievements");

export const submitAnswer = (questionId, answer) =>
  request("/submit-answer", "Failed to validate answer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ questionId, answer }),
  });

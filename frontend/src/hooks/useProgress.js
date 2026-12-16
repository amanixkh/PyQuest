import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "pyquest_progress_v1";

export const LEVELS = [
  { level: 1, title: "Python Beginner", minXP: 0, nextXP: 100 },
  { level: 2, title: "Code Explorer", minXP: 100, nextXP: 250 },
  { level: 3, title: "Python Learner", minXP: 250, nextXP: 450 },
  { level: 4, title: "Code Master", minXP: 450, nextXP: 700 },
  { level: 5, title: "Python Champion", minXP: 700, nextXP: 1000 },
];

export function getLevelInfo(xp) {
  let current = LEVELS[0];
  for (const item of LEVELS) {
    if (xp >= item.minXP) current = item;
  }
  const span = Math.max(1, current.nextXP - current.minXP);
  const percent = current.level === 5 ? 100 : Math.min(100, Math.round(((xp - current.minXP) / span) * 100));
  return { ...current, percent };
}

function getDateStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_PROGRESS = {
  studentName: "Alex",
  xp: 0,
  completedLessons: [],
  completedUnits: [],
  currentLevel: 1,
  streak: 0,
  lastActiveDate: null,
  achievements: [],
  dailyXP: 0,
  dailyGoal: 50,
  weeklyActivity: {},
};

function loadProgressSafely() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return DEFAULT_PROGRESS;
    const isNewDay = parsed.lastActiveDate && parsed.lastActiveDate !== getDateStr();
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedUnits: Array.isArray(parsed.completedUnits) ? parsed.completedUnits : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      weeklyActivity: parsed.weeklyActivity && typeof parsed.weeklyActivity === "object" ? parsed.weeklyActivity : {},
      dailyXP: isNewDay ? 0 : Number(parsed.dailyXP) || 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function evaluateAchievements(s) {
  const rules = [
    ["first_lesson", s.completedLessons.length >= 1],
    ["python_beginner", s.completedUnits.includes(1)],
    ["xp_100", s.xp >= 100],
    ["streak_3", s.streak >= 3],
    ["loop_master", s.completedUnits.includes(5)],
    ["function_explorer", s.completedUnits.includes(7)],
    ["python_champion", s.completedLessons.length >= 14],
  ];
  const unlocked = new Set(s.achievements);
  rules.forEach(([id, met]) => met && unlocked.add(id));
  return Array.from(unlocked);
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgressSafely);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
  }, [progress]);

  const applyActivityAndXP = useCallback((prev, addedXP) => {
    const today = getDateStr();
    const yesterday = getDateStr(-1);
    let nextStreak = prev.streak;
    let nextDailyXP = prev.dailyXP;

    if (prev.lastActiveDate !== today) {
      nextDailyXP = 0;
      nextStreak = prev.lastActiveDate === yesterday ? prev.streak + 1 : 1;
    } else if (nextStreak === 0 && addedXP > 0) {
      nextStreak = 1;
    }

    const nextXP = prev.xp + addedXP;
    return {
      ...prev,
      xp: nextXP,
      currentLevel: getLevelInfo(nextXP).level,
      streak: nextStreak,
      lastActiveDate: today,
      dailyXP: nextDailyXP + addedXP,
      weeklyActivity: { ...prev.weeklyActivity, [today]: (prev.weeklyActivity[today] || 0) + addedXP },
    };
  }, []);

  const addXP = useCallback((amount) => {
    if (!amount || amount <= 0) return;
    setProgress((prev) => {
      const updated = applyActivityAndXP(prev, amount);
      return { ...updated, achievements: evaluateAchievements(updated) };
    });
  }, [applyActivityAndXP]);

  const completeLesson = useCallback((lessonId, unitId, lessonBonusXP = 20, unitLessonIds = []) => {
    let result = { alreadyCompleted: false, bonusEarned: 0, unitCompleted: false, newlyUnlocked: [] };

    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) {
        result = { alreadyCompleted: true, bonusEarned: 0, unitCompleted: false, newlyUnlocked: [] };
        return prev;
      }

      const nextCompletedLessons = [...prev.completedLessons, lessonId];
      const isNewUnitDone =
        unitLessonIds.length > 0 &&
        !prev.completedUnits.includes(unitId) &&
        unitLessonIds.every((id) => nextCompletedLessons.includes(id));

      const unitBonus = isNewUnitDone ? 50 : 0;
      const totalBonus = lessonBonusXP + unitBonus;
      const withXP = applyActivityAndXP(prev, totalBonus);
      const nextState = {
        ...withXP,
        completedLessons: nextCompletedLessons,
        completedUnits: isNewUnitDone ? [...prev.completedUnits, unitId] : prev.completedUnits,
      };
      const nextAchievements = evaluateAchievements(nextState);
      result = {
        alreadyCompleted: false,
        bonusEarned: totalBonus,
        unitCompleted: isNewUnitDone,
        newlyUnlocked: nextAchievements.filter((a) => !prev.achievements.includes(a)),
      };
      return { ...nextState, achievements: nextAchievements };
    });

    return result;
  }, [applyActivityAndXP]);

  const setDailyGoal = useCallback((goal) => {
    setProgress((prev) => ({ ...prev, dailyGoal: Number(goal) || 50 }));
  }, []);

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return { progress, levelInfo: getLevelInfo(progress.xp), addXP, completeLesson, setDailyGoal, resetProgress };
}

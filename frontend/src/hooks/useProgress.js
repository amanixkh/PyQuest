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
    if (xp >= item.minXP) {
      current = item;
    }
  }
  const progressInLevel = xp - current.minXP;
  const levelSpan = Math.max(1, current.nextXP - current.minXP);
  const percent = current.level === 5 ? 100 : Math.min(100, Math.round((progressInLevel / levelSpan) * 100));
  return { ...current, percent };
}

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayDateString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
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
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULT_PROGRESS;

    const today = getTodayDateString();
    const isNewDay = parsed.lastActiveDate && parsed.lastActiveDate !== today;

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

function evaluateAchievements(state) {
  const unlocked = new Set(state.achievements);

  if (state.completedLessons.length >= 1) unlocked.add("first_lesson");
  if (state.completedUnits.includes(1)) unlocked.add("python_beginner");
  if (state.xp >= 100) unlocked.add("xp_100");
  if (state.streak >= 3) unlocked.add("streak_3");
  if (state.completedUnits.includes(5)) unlocked.add("loop_master");
  if (state.completedUnits.includes(7)) unlocked.add("function_explorer");
  if (state.completedLessons.length >= 14) unlocked.add("python_champion");

  return Array.from(unlocked);
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgressSafely);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const applyActivityAndXP = useCallback((prev, addedXP) => {
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();

    let nextStreak = prev.streak;
    let nextDailyXP = prev.dailyXP;

    if (prev.lastActiveDate !== today) {
      nextDailyXP = 0;
      if (prev.lastActiveDate === yesterday) {
        nextStreak = prev.streak + 1;
      } else {
        nextStreak = 1;
      }
    } else if (nextStreak === 0 && addedXP > 0) {
      nextStreak = 1;
    }

    const nextXP = prev.xp + addedXP;
    const nextLevel = getLevelInfo(nextXP).level;
    const prevTodayXP = prev.weeklyActivity[today] || 0;

    return {
      ...prev,
      xp: nextXP,
      currentLevel: nextLevel,
      streak: nextStreak,
      lastActiveDate: today,
      dailyXP: nextDailyXP + addedXP,
      weeklyActivity: {
        ...prev.weeklyActivity,
        [today]: prevTodayXP + addedXP,
      },
    };
  }, []);

  const addXP = useCallback(
    (amount) => {
      if (!amount || amount <= 0) return;
      setProgress((prev) => {
        const updated = applyActivityAndXP(prev, amount);
        return {
          ...updated,
          achievements: evaluateAchievements(updated),
        };
      });
    },
    [applyActivityAndXP]
  );

  const completeLesson = useCallback(
    (lessonId, unitId, lessonBonusXP = 20, unitLessonIds = []) => {
      let result = { alreadyCompleted: false, bonusEarned: 0, unitCompleted: false, newlyUnlocked: [] };

      setProgress((prev) => {
        if (prev.completedLessons.includes(lessonId)) {
          result = { alreadyCompleted: true, bonusEarned: 0, unitCompleted: false, newlyUnlocked: [] };
          return prev;
        }

        const nextCompletedLessons = [...prev.completedLessons, lessonId];
        const isUnitDone =
          unitLessonIds.length > 0 &&
          unitLessonIds.every((id) => nextCompletedLessons.includes(id));

        const nextCompletedUnits =
          isUnitDone && !prev.completedUnits.includes(unitId)
            ? [...prev.completedUnits, unitId]
            : prev.completedUnits;

        const unitBonus = isUnitDone && !prev.completedUnits.includes(unitId) ? 50 : 0;
        const totalBonus = lessonBonusXP + unitBonus;

        const withXP = applyActivityAndXP(prev, totalBonus);
        const nextState = {
          ...withXP,
          completedLessons: nextCompletedLessons,
          completedUnits: nextCompletedUnits,
        };
        const nextAchievements = evaluateAchievements(nextState);
        const newlyUnlocked = nextAchievements.filter((a) => !prev.achievements.includes(a));

        result = {
          alreadyCompleted: false,
          bonusEarned: totalBonus,
          unitCompleted: unitBonus > 0,
          newlyUnlocked,
        };

        return {
          ...nextState,
          achievements: nextAchievements,
        };
      });

      return result;
    },
    [applyActivityAndXP]
  );

  const setDailyGoal = useCallback((goal) => {
    setProgress((prev) => ({
      ...prev,
      dailyGoal: Number(goal) || 50,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const levelInfo = getLevelInfo(progress.xp);

  return {
    progress,
    levelInfo,
    addXP,
    completeLesson,
    setDailyGoal,
    resetProgress,
  };
}

import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useProgress } from "./hooks/useProgress";
import LevelUpModal from "./components/LevelUpModal";
import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import LearnPathPage from "./pages/LearnPathPage";
import LessonPage from "./pages/LessonPage";
import QuizPage from "./pages/QuizPage";
import AchievementsPage from "./pages/AchievementsPage";

export default function App() {
  const { progress, levelInfo, addXP, completeLesson, setDailyGoal, resetProgress } =
    useProgress();

  // Show the level-up celebration when the level number goes up
  const lastLevel = useRef(levelInfo.level);
  const [levelUp, setLevelUp] = useState(null);
  useEffect(() => {
    if (levelInfo.level > lastLevel.current) {
      setLevelUp(levelInfo);
    }
    lastLevel.current = levelInfo.level;
  }, [levelInfo]);

  return (
    <BrowserRouter>
      <LevelUpModal level={levelUp} onClose={() => setLevelUp(null)} />
      <Routes>
        <Route
          path="/"
          element={<LandingPage progress={progress} levelInfo={levelInfo} />}
        />
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              progress={progress}
              levelInfo={levelInfo}
              setDailyGoal={setDailyGoal}
              resetProgress={resetProgress}
            />
          }
        />
        <Route
          path="/learn"
          element={<LearnPathPage progress={progress} levelInfo={levelInfo} />}
        />
        <Route
          path="/lesson/:id"
          element={
            <LessonPage
              progress={progress}
              levelInfo={levelInfo}
              addXP={addXP}
              completeLesson={completeLesson}
            />
          }
        />
        <Route
          path="/quiz"
          element={<QuizPage progress={progress} levelInfo={levelInfo} addXP={addXP} />}
        />
        <Route
          path="/achievements"
          element={<AchievementsPage progress={progress} levelInfo={levelInfo} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

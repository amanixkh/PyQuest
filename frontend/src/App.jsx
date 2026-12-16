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
  const { progress, levelInfo, addXP, completeLesson, setDailyGoal, resetProgress } = useProgress();
  const lastLevel = useRef(levelInfo.level);
  const [levelUp, setLevelUp] = useState(null);

  useEffect(() => {
    if (levelInfo.level > lastLevel.current) setLevelUp(levelInfo);
    lastLevel.current = levelInfo.level;
  }, [levelInfo]);

  const shared = { progress, levelInfo };

  return (
    <BrowserRouter>
      <LevelUpModal level={levelUp} onClose={() => setLevelUp(null)} />
      <Routes>
        <Route path="/" element={<LandingPage {...shared} />} />
        <Route path="/dashboard" element={<DashboardPage {...shared} setDailyGoal={setDailyGoal} resetProgress={resetProgress} />} />
        <Route path="/learn" element={<LearnPathPage {...shared} />} />
        <Route path="/lesson/:id" element={<LessonPage {...shared} addXP={addXP} completeLesson={completeLesson} />} />
        <Route path="/quiz" element={<QuizPage {...shared} addXP={addXP} />} />
        <Route path="/achievements" element={<AchievementsPage {...shared} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

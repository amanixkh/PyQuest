import React, { useEffect, useState } from "react";
import { Trophy, AlertCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProgressBar from "../components/ProgressBar";
import AchievementBadge from "../components/AchievementBadge";
import MascotMessage from "../components/MascotMessage";
import { fetchAchievements } from "../data/api";

export default function AchievementsPage({ progress, levelInfo }) {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAchievements()
      .then((data) => setAchievements(data.achievements || []))
      .catch(() => setError("Could not load achievements from the Flask backend."))
      .finally(() => setLoading(false));
  }, []);

  const unlockedCount = achievements.filter((a) =>
    progress.achievements.includes(a.id)
  ).length;

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      <Navbar progress={progress} levelInfo={levelInfo} />

      <div className="flex flex-1">
        <Sidebar levelInfo={levelInfo} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-5xl mx-auto w-full space-y-6 animate-fadeSlideUp">
          <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
                <Trophy className="w-4 h-4 text-[#FFC857]" />
                <span>Achievements Gallery</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D] mt-1">
                Your Python Badges
              </h1>
              <p className="text-sm text-[#263449]/75 mt-1">
                Badges unlock automatically as you earn XP, build streaks, and finish units.
              </p>
            </div>

            <div className="w-full sm:w-56 space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-[#172B4D]">
                <span>Unlocked</span>
                <span>
                  {unlockedCount} / {achievements.length || 7}
                </span>
              </div>
              <ProgressBar
                value={unlockedCount}
                max={achievements.length || 7}
                color="bg-[#FFC857]"
                trackColor="bg-[#FFF7E0]"
                height="h-3"
              />
            </div>
          </div>

          <MascotMessage state={unlockedCount === 0 ? "encouraging" : unlockedCount === (achievements.length || 7) ? "celebrating" : "happy"} size={84}>
            <span className="font-semibold">
              {unlockedCount === 0
                ? "No badges yet. Finish your first lesson to unlock one!"
                : `You have unlocked ${unlockedCount} badge${unlockedCount > 1 ? "s" : ""}. Keep going!`}
            </span>
          </MascotMessage>

          {loading ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-card">
              <div className="w-10 h-10 border-4 border-[#16A36A] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm font-semibold text-[#263449]/70">Loading achievements...</p>
            </div>
          ) : error ? (
            <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 flex items-start gap-3 text-rose-800">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <p className="text-sm font-semibold">{error}</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {achievements.map((ach) => (
                <AchievementBadge
                  key={ach.id}
                  achievement={ach}
                  unlocked={progress.achievements.includes(ach.id)}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

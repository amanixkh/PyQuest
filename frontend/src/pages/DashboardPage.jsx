import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Play,
  Target,
  CheckCircle2,
  Award,
  TrendingUp,
  RotateCcw,
  User,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import XPCard from "../components/XPCard";
import StreakCard from "../components/StreakCard";
import ProgressBar from "../components/ProgressBar";
import AchievementBadge from "../components/AchievementBadge";
import Mascot from "../components/Mascot";
import { fetchLessons, fetchAchievements } from "../data/api";

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    days.push({ key, label });
  }
  return days;
}

export default function DashboardPage({ progress, levelInfo, setDailyGoal, resetProgress }) {
  const [units, setUnits] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchLessons(), fetchAchievements()])
      .then(([lessonsData, achData]) => {
        setUnits(lessonsData.units || []);
        setAchievements(achData.achievements || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const allLessons = units.flatMap((u) =>
    u.lessons.map((l) => ({ ...l, unitTitle: u.title, unitNumber: u.number }))
  );
  const totalLessons = allLessons.length || 14;
  const completedCount = progress.completedLessons.length;
  const overallPercent = Math.round((completedCount / totalLessons) * 100);
  const nextLesson = allLessons.find((l) => !progress.completedLessons.includes(l.id));

  const dailyGoalPercent = Math.min(
    100,
    Math.round((progress.dailyXP / Math.max(1, progress.dailyGoal)) * 100)
  );

  const last7Days = getLast7Days();
  const maxDayXP = Math.max(
    50,
    ...last7Days.map((d) => progress.weeklyActivity?.[d.key] || 0)
  );

  const unlockedAchievements = achievements.filter((a) =>
    progress.achievements.includes(a.id)
  );

  // Pip greets the student first, then reacts to their progress
  const [greeted, setGreeted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setGreeted(true), 3500);
    return () => clearTimeout(timer);
  }, []);
  const mascotState = !greeted
    ? "greeting"
    : dailyGoalPercent >= 100
    ? "happy"
    : completedCount > 0
    ? "encouraging"
    : "idle";

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      <Navbar progress={progress} levelInfo={levelInfo} />

      <div className="flex flex-1">
        <Sidebar levelInfo={levelInfo} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-6xl mx-auto w-full space-y-6 animate-fadeSlideUp">
          {/* Welcome Banner */}
          <section className="bg-[#172B4D] text-white rounded-3xl p-6 sm:p-8 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="shrink-0 bg-white/10 rounded-3xl px-2 pt-2 relative">
                <Mascot state={mascotState} size={104} />
                <div className="absolute -top-2 -right-2 w-9 h-9 rounded-xl bg-[#16A36A] flex items-center justify-center border-2 border-[#FFC857]" title="Student profile">
                  <User className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC857]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    Level {levelInfo.level} • {levelInfo.title}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Welcome back, {progress.studentName}!
                </h1>
                <p className="text-sm text-slate-300 mt-1">
                  {completedCount === 0
                    ? "Start your first Python lesson today and earn your first badge."
                    : `You've completed ${completedCount} of ${totalLessons} lessons. Keep going!`}
                </p>
              </div>
            </div>

            <div className="w-full md:w-64 bg-white/10 rounded-2xl p-4 space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span>Level {levelInfo.level} Progress</span>
                <span className="text-[#FFC857]">{levelInfo.percent}%</span>
              </div>
              <ProgressBar
                value={levelInfo.percent}
                max={100}
                color="bg-[#FFC857]"
                trackColor="bg-white/20"
                height="h-2.5"
              />
              <p className="text-[11px] text-slate-300">
                {levelInfo.level < 5
                  ? `${Math.max(0, levelInfo.nextXP - progress.xp)} XP to Level ${
                      levelInfo.level + 1
                    }`
                  : "Maximum level reached!"}
              </p>
            </div>
          </section>

          {/* Statistics Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <XPCard xp={progress.xp} />
            <StreakCard streak={progress.streak} />

            <div className="bg-white rounded-2xl p-5 shadow-card border border-slate-100 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#263449]/60">
                  Completed Lessons
                </span>
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-sky-600" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-[#172B4D]">
                {completedCount} / {totalLessons}
              </p>
              <p className="text-xs text-[#263449]/65 font-medium mt-1">
                {progress.completedUnits.length} of 7 units finished
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-card border border-slate-100 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#263449]/60">
                  Overall Progress
                </span>
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-[#172B4D]">{overallPercent}%</p>
              <div className="mt-2">
                <ProgressBar value={overallPercent} max={100} height="h-2" />
              </div>
            </div>
          </section>

          {/* Continue Learning + Daily Goal */}
          <section className="grid lg:grid-cols-3 gap-6">
            {/* Continue Learning */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-card border border-slate-200/70 flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
                    Continue Learning
                  </span>
                  {loading ? (
                    <h2 className="text-xl font-extrabold text-[#172B4D] mt-1">
                      Loading next lesson...
                    </h2>
                  ) : nextLesson ? (
                    <>
                      <h2 className="text-2xl font-extrabold text-[#172B4D] mt-1">
                        Lesson {nextLesson.number}: {nextLesson.title}
                      </h2>
                      <p className="text-sm text-[#263449]/75 mt-1">
                        Unit {nextLesson.unitNumber}: {nextLesson.unitTitle} —{" "}
                        {nextLesson.description}
                      </p>
                    </>
                  ) : (
                    <>
                      <h2 className="text-2xl font-extrabold text-[#172B4D] mt-1">
                        All 14 Lessons Completed!
                      </h2>
                      <p className="text-sm text-[#263449]/75 mt-1">
                        Amazing work! Test your mastery in the Quiz Arena or replay any lesson.
                      </p>
                    </>
                  )}
                </div>
                {nextLesson && (
                  <span className="shrink-0 bg-[#FFF7E0] text-[#172B4D] font-extrabold text-xs px-3 py-1.5 rounded-full border border-[#FFC857]">
                    +{nextLesson.xpReward} XP
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {nextLesson ? (
                  <Link
                    to={`/lesson/${nextLesson.id}`}
                    className="duolingo-btn inline-flex items-center gap-2 bg-[#16A36A] hover:bg-[#128556] text-white font-extrabold px-6 py-3.5 rounded-xl shadow-button"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Continue</span>
                  </Link>
                ) : (
                  <Link
                    to="/quiz"
                    className="duolingo-btn inline-flex items-center gap-2 bg-[#16A36A] hover:bg-[#128556] text-white font-extrabold px-6 py-3.5 rounded-xl shadow-button"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Take Quiz Challenge</span>
                  </Link>
                )}
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#172B4D] font-bold px-5 py-3.5 rounded-xl transition text-sm"
                >
                  Full Learning Path
                </Link>
              </div>
            </div>

            {/* Daily Goal */}
            <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200/70 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#16A36A]" />
                  <h2 className="font-extrabold text-lg text-[#172B4D]">Daily XP Goal</h2>
                </div>
                <select
                  aria-label="Daily XP target"
                  value={progress.dailyGoal}
                  onChange={(e) => setDailyGoal(e.target.value)}
                  className="text-xs font-bold bg-[#F7F9FC] border border-slate-200 rounded-lg px-2.5 py-1.5 text-[#172B4D]"
                >
                  <option value={30}>30 XP / day</option>
                  <option value={50}>50 XP / day</option>
                  <option value={100}>100 XP / day</option>
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-[#16A36A]">{progress.dailyXP} XP earned today</span>
                  <span className="text-[#263449]/60">Target: {progress.dailyGoal} XP</span>
                </div>
                <ProgressBar value={progress.dailyXP} max={progress.dailyGoal} height="h-3.5" />
              </div>

              <p className="text-xs font-medium text-[#263449]/75 bg-[#E5F5EC]/70 rounded-xl p-3">
                {dailyGoalPercent >= 100
                  ? "Daily goal smashed! You're building a strong Python habit."
                  : `Just ${Math.max(
                      0,
                      progress.dailyGoal - progress.dailyXP
                    )} more XP to hit your daily goal!`}
              </p>
            </div>
          </section>

          {/* Weekly Activity + Recent Achievements */}
          <section className="grid lg:grid-cols-2 gap-6">
            {/* Weekly Activity Chart */}
            <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200/70">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-extrabold text-lg text-[#172B4D]">Weekly Activity</h2>
                  <p className="text-xs text-[#263449]/65">XP earned over the last 7 days</p>
                </div>
                <span className="text-xs font-bold text-[#16A36A] bg-[#E5F5EC] px-3 py-1 rounded-full">
                  Last 7 Days
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-40 pt-4">
                {last7Days.map((day) => {
                  const val = progress.weeklyActivity?.[day.key] || 0;
                  const barHeight = val > 0 ? Math.max(14, Math.round((val / maxDayXP) * 100)) : 6;
                  return (
                    <div key={day.key} className="flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[10px] font-bold text-[#263449]/60">
                        {val > 0 ? `${val}` : ""}
                      </span>
                      <div className="w-full max-w-[36px] bg-slate-100 rounded-t-xl h-28 flex items-end overflow-hidden">
                        <div
                          className={`w-full rounded-t-xl transition-all duration-500 ${
                            val > 0 ? "bg-[#16A36A]" : "bg-slate-200"
                          }`}
                          style={{ height: `${barHeight}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-[#263449]/75">{day.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Achievements */}
            <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200/70 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#FFC857]" />
                  <h2 className="font-extrabold text-lg text-[#172B4D]">Recent Achievements</h2>
                </div>
                <Link
                  to="/achievements"
                  className="text-xs font-bold text-[#16A36A] hover:underline"
                >
                  View All ({unlockedAchievements.length}/{achievements.length || 7})
                </Link>
              </div>

              {unlockedAchievements.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-6 bg-[#F7F9FC] rounded-2xl border border-dashed border-slate-200">
                  <Mascot state="sleeping" size={110} />
                  <p className="font-bold text-sm text-[#172B4D]">No badges unlocked yet</p>
                  <p className="text-xs text-[#263449]/65 mt-1 max-w-xs">
                    Complete your first lesson to unlock the "First Lesson" achievement!
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {unlockedAchievements.slice(-2).map((ach) => (
                    <AchievementBadge key={ach.id} achievement={ach} unlocked />
                  ))}
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-[#263449]/55">
                  Progress saved in browser LocalStorage
                </span>
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-rose-500 transition"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Demo
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

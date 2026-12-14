import React, { useEffect, useState } from "react";
import { Map } from "lucide-react";
import Mascot from "../components/Mascot";
import MascotMessage from "../components/MascotMessage";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import LessonPath from "../components/LessonPath";
import ProgressBar from "../components/ProgressBar";
import { fetchLessons } from "../data/api";

export default function LearnPathPage({ progress, levelInfo }) {
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLessons()
      .then((data) => setUnits(data.units || []))
      .catch(() => setError("Could not connect to the Flask backend. Make sure app.py is running on port 5000."))
      .finally(() => setLoading(false));
  }, []);

  const totalLessons = units.reduce((sum, u) => sum + u.lessons.length, 0) || 14;
  const completedCount = progress.completedLessons.length;

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      <Navbar progress={progress} levelInfo={levelInfo} />

      <div className="flex flex-1">
        <Sidebar levelInfo={levelInfo} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-4xl mx-auto w-full space-y-6 animate-fadeSlideUp">
          <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
                <Map className="w-4 h-4" />
                <span>Python Learning Path</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D] mt-1">
                7 Units to Master Python
              </h1>
              <p className="text-sm text-[#263449]/75 mt-1">
                Complete lessons sequentially to unlock the next challenge.
              </p>
            </div>

            <div className="w-full sm:w-52 space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-[#172B4D]">
                <span>Course Progress</span>
                <span>
                  {completedCount}/{totalLessons}
                </span>
              </div>
              <ProgressBar value={completedCount} max={totalLessons} height="h-3" />
            </div>
          </div>

          <MascotMessage state="pointing" size={84}>
            <span className="font-semibold">
              {completedCount === 0
                ? "Start with the glowing green lesson below!"
                : completedCount >= totalLessons
                ? "You finished every lesson. Replay any of them to practice!"
                : "Your next lesson is the glowing green one. Let's go!"}
            </span>
          </MascotMessage>

          {loading ? (
            <div className="bg-white rounded-3xl p-10 text-center shadow-card border border-slate-100 flex flex-col items-center">
              <Mascot state="thinking" size={120} />
              <p className="text-sm font-semibold text-[#263449]/70 mt-2">Loading Python curriculum...</p>
            </div>
          ) : error ? (
            <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 flex items-center gap-3 text-rose-800">
              <Mascot state="wrong" size={90} />
              <div>
                <h3 className="font-bold">Backend Connection Error</h3>
                <p className="text-sm mt-1">{error}</p>
              </div>
            </div>
          ) : (
            <LessonPath units={units} completedLessons={progress.completedLessons} />
          )}
        </main>
      </div>
    </div>
  );
}

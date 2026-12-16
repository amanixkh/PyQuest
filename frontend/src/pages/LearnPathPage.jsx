import React, { useEffect, useState } from "react";
import { Map } from "lucide-react";
import AppLayout, { MascotStatus } from "../components/AppLayout";
import MascotMessage from "../components/MascotMessage";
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
    <AppLayout progress={progress} levelInfo={levelInfo} maxWidth="max-w-4xl">
      <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
            <Map className="w-4 h-4" />
            <span>Python Learning Path</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D] mt-1">7 Units to Master Python</h1>
          <p className="text-sm text-[#263449]/75 mt-1">Complete lessons sequentially to unlock the next challenge.</p>
        </div>

        <div className="w-full sm:w-52 space-y-1.5">
          <div className="flex justify-between text-xs font-bold text-[#172B4D]">
            <span>Course Progress</span>
            <span>{completedCount}/{totalLessons}</span>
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
        <MascotStatus state="thinking" message="Loading Python curriculum..." />
      ) : error ? (
        <MascotStatus state="wrong" title="Backend Connection Error" message={error} />
      ) : (
        <LessonPath units={units} completedLessons={progress.completedLessons} />
      )}
    </AppLayout>
  );
}

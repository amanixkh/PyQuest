import React from "react";
import { CheckCircle2, BookOpen } from "lucide-react";
import LessonCard from "./LessonCard";

export default function LessonPath({ units, completedLessons }) {
  // Determine the first uncompleted lesson ID so sequential unlocking works cleanly
  const allLessons = units.flatMap((u) => u.lessons);
  const firstUncompleted = allLessons.find((l) => !completedLessons.includes(l.id));
  const activeLessonId = firstUncompleted ? firstUncompleted.id : null;

  return (
    <div className="space-y-10">
      {units.map((unit) => {
        const unitCompletedCount = unit.lessons.filter((l) =>
          completedLessons.includes(l.id)
        ).length;
        const isUnitDone = unitCompletedCount === unit.lessons.length;

        return (
          <section
            key={unit.id}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden"
          >
            {/* Unit Banner */}
            <div
              className={`px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isUnitDone
                  ? "bg-[#16A36A] text-white"
                  : "bg-[#172B4D] text-white"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-85">
                  <BookOpen className="w-4 h-4 text-[#FFC857]" />
                  <span>Unit {unit.number}</span>
                </div>
                <h3 className="text-xl font-extrabold mt-0.5">{unit.title}</h3>
                <p className="text-sm text-white/80 mt-0.5">{unit.description}</p>
              </div>
              <div className="shrink-0 flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3.5 py-2 rounded-xl text-xs font-bold">
                {isUnitDone && <CheckCircle2 className="w-4 h-4 text-[#FFC857]" />}
                <span>
                  {unitCompletedCount} / {unit.lessons.length} Lessons
                </span>
              </div>
            </div>

            {/* Vertical Lesson Nodes */}
            <div className="py-10 px-4 flex flex-col items-center gap-8 relative bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:20px_20px]">
              {unit.lessons.map((lesson, idx) => {
                let status = "locked";
                if (completedLessons.includes(lesson.id)) {
                  status = "completed";
                } else if (lesson.id === activeLessonId) {
                  status = "unlocked";
                }

                const align = idx % 2 === 0 ? "left" : "right";

                return (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    status={status}
                    align={align}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

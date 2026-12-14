import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import ProgressBar from "../components/ProgressBar";
import CodeBlock from "../components/CodeBlock";
import QuestionCard from "../components/QuestionCard";
import Mascot from "../components/Mascot";
import ConfettiCelebration from "../components/ConfettiCelebration";
import { fetchLessonById, fetchLessons, submitAnswer } from "../data/api";

export default function LessonPage({ progress, levelInfo, addXP, completeLesson }) {
  const { id } = useParams();
  const lessonId = Number(id);
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [unitLessonIds, setUnitLessonIds] = useState([]);
  const [step, setStep] = useState(-1); // -1 = concept overview, 0..N-1 = questions, N = complete
  const [earnedInSession, setEarnedInSession] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [completionInfo, setCompletionInfo] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const alreadyCompletedBefore = progress.completedLessons.includes(lessonId);

  useEffect(() => {
    setLoading(true);
    setError("");
    setStep(-1);
    setEarnedInSession(0);
    setCorrectCount(0);
    setCompletionInfo(null);

    Promise.all([fetchLessonById(lessonId), fetchLessons()])
      .then(([lessonData, unitsData]) => {
        setLesson(lessonData);
        const unit = (unitsData.units || []).find((u) => u.id === lessonData.unitId);
        setUnitLessonIds(unit ? unit.lessons.map((l) => l.id) : []);
      })
      .catch(() => setError("Could not load this lesson. Make sure the Flask backend is running."))
      .finally(() => setLoading(false));
  }, [lessonId]);

  const handleAnswerSubmit = async (questionId, answer) => {
    setSubmitting(true);
    try {
      const result = await submitAnswer(questionId, answer);
      if (result.correct) {
        setCorrectCount((c) => c + 1);
        if (!alreadyCompletedBefore) {
          addXP(result.xpReward);
          setEarnedInSession((prev) => prev + result.xpReward);
        }
      }
      return result;
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    if (!lesson) return;
    const nextStep = step + 1;
    if (nextStep >= lesson.questions.length) {
      const info = completeLesson(lesson.id, lesson.unitId, lesson.xpReward, unitLessonIds);
      setCompletionInfo(info);
    }
    setStep(nextStep);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
        <Navbar progress={progress} levelInfo={levelInfo} />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-[#16A36A] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="font-semibold text-[#263449]/70">Loading lesson...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
        <Navbar progress={progress} levelInfo={levelInfo} />
        <div className="max-w-xl mx-auto p-6 mt-12">
          <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 text-rose-800 space-y-4">
            <div className="flex items-center gap-2 font-bold">
              <AlertCircle className="w-5 h-5" />
              <span>{error || "Lesson not found"}</span>
            </div>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#172B4D] bg-white px-4 py-2 rounded-xl border border-slate-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Learning Path
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalSteps = lesson.questions.length + 1; // overview + questions
  const currentProgressValue = step === -1 ? 0.5 : Math.min(totalSteps, step + 1);
  const isFinished = step >= lesson.questions.length;

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      <Navbar progress={progress} levelInfo={levelInfo} />
      <ConfettiCelebration active={isFinished} />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        {/* Top Progress Header */}
        <div className="flex items-center gap-4">
          <Link
            to="/learn"
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#263449] hover:border-[#16A36A] transition shrink-0"
            title="Back to Learning Path"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-[#263449]/70">
              <span>
                Unit {lesson.unitId}: {lesson.unitTitle} • Lesson {lesson.number}
              </span>
              <span>
                {isFinished
                  ? "Completed!"
                  : step === -1
                  ? "Concept Overview"
                  : `Question ${step + 1} of ${lesson.questions.length}`}
              </span>
            </div>
            <ProgressBar value={currentProgressValue} max={totalSteps} height="h-3" />
          </div>
        </div>

        {alreadyCompletedBefore && !isFinished && (
          <div className="bg-[#FFF7E0] border border-[#FFC857] text-[#172B4D] px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#16A36A] shrink-0" />
            <span>
              Practice Mode: You already completed this lesson, so duplicate XP rewards are disabled.
            </span>
          </div>
        )}

        {/* Step -1: Concept Overview */}
        {step === -1 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 sm:p-8 space-y-6 animate-fadeSlideUp">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
              <BookOpen className="w-4 h-4" />
              <span>Lesson {lesson.number} Concept</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot state="learning" size={110} />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">
                  {lesson.title}
                </h1>
              </div>
            </div>
            <p className="text-base text-[#263449]/85 leading-relaxed">
              {lesson.explanation}
            </p>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#263449]/60">
                Python Example
              </p>
              <CodeBlock code={lesson.codeExample} title={`lesson_${lesson.number}.py`} />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="duolingo-btn inline-flex items-center gap-2 bg-[#16A36A] hover:bg-[#128556] text-white font-extrabold px-7 py-3.5 rounded-xl shadow-button"
              >
                <span>Start Practice ({lesson.questions.length} Questions)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Steps 0..N-1: Interactive Questions */}
        {step >= 0 && step < lesson.questions.length && (
          <QuestionCard
            question={lesson.questions[step]}
            onSubmitAnswer={handleAnswerSubmit}
            onNext={handleNext}
            isLastQuestion={step === lesson.questions.length - 1}
            submitting={submitting}
          />
        )}

        {/* Completion Celebration Screen */}
        {isFinished && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-8 text-center space-y-6 animate-pop">
            <div className="flex justify-center">
              <Mascot state="celebrating" size={190} />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#E5F5EC] text-[#16A36A] px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                Lesson Complete!
              </span>
              <h2 className="text-3xl font-extrabold text-[#172B4D] mt-3">
                Great job on {lesson.title}!
              </h2>
              <p className="text-sm text-[#263449]/75 mt-1">
                You answered {correctCount} of {lesson.questions.length} questions correctly.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <div className="bg-[#E5F5EC] rounded-2xl p-4">
                <p className="text-xs font-bold uppercase text-[#16A36A]">XP Earned</p>
                <p className="text-2xl font-extrabold text-[#172B4D] mt-1">
                  +{earnedInSession + (completionInfo?.bonusEarned || 0)} XP
                </p>
              </div>
              <div className="bg-[#FFF7E0] rounded-2xl p-4">
                <p className="text-xs font-bold uppercase text-amber-700">Accuracy</p>
                <p className="text-2xl font-extrabold text-[#172B4D] mt-1">
                  {Math.round((correctCount / lesson.questions.length) * 100)}%
                </p>
              </div>
            </div>

            {completionInfo?.unitCompleted && (
              <div className="bg-[#172B4D] text-white rounded-2xl p-4 max-w-md mx-auto text-sm font-bold">
                Unit {lesson.unitId} Completed! +50 Bonus XP awarded!
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/learn"
                className="px-6 py-3 rounded-xl font-bold text-sm bg-slate-100 hover:bg-slate-200 text-[#172B4D] transition"
              >
                Back to Learning Path
              </Link>
              {lesson.id < 14 && (
                <button
                  type="button"
                  onClick={() => navigate(`/lesson/${lesson.id + 1}`)}
                  className="duolingo-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-extrabold text-sm bg-[#16A36A] hover:bg-[#128556] text-white shadow-button"
                >
                  <span>Next Lesson</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

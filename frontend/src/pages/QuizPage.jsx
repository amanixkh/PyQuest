import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swords, RotateCcw, Sparkles } from "lucide-react";
import AppLayout, { MascotStatus } from "../components/AppLayout";
import Mascot from "../components/Mascot";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";
import ConfettiCelebration from "../components/ConfettiCelebration";
import { fetchQuizQuestions, submitAnswer } from "../data/api";

export default function QuizPage({ progress, levelInfo, addXP }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadQuiz = () => {
    setLoading(true);
    setError("");
    setIndex(0);
    setScore(0);
    setXpEarned(0);

    fetchQuizQuestions()
      .then((data) => setQuestions(data.questions || []))
      .catch(() => setError("Could not load quiz questions. Make sure the Flask backend is running."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadQuiz();
  }, []);

  const handleSubmit = async (questionId, answer) => {
    setSubmitting(true);
    try {
      const result = await submitAnswer(questionId, answer);
      if (result.correct) {
        setScore((s) => s + 1);
        addXP(result.xpReward);
        setXpEarned((x) => x + result.xpReward);
      }
      return result;
    } finally {
      setSubmitting(false);
    }
  };

  const isFinished = !loading && questions.length > 0 && index >= questions.length;
  const passedQuiz = isFinished && score >= Math.ceil(questions.length / 2);

  return (
    <AppLayout
      progress={progress}
      levelInfo={levelInfo}
      maxWidth="max-w-3xl"
      animate={false}
      topSlot={<ConfettiCelebration active={passedQuiz} />}
    >
      <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
            <Swords className="w-4 h-4" />
            <span>Quiz Challenge Arena</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#172B4D] mt-1">Mixed Python Challenge</h1>
        </div>

        {questions.length > 0 && !isFinished && (
          <div className="w-full sm:w-48 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-[#172B4D]">
              <span>Question {index + 1} / {questions.length}</span>
              <span className="text-[#16A36A]">+{xpEarned} XP</span>
            </div>
            <ProgressBar value={index + 1} max={questions.length} height="h-2.5" />
          </div>
        )}
      </div>

      {loading ? (
        <MascotStatus state="thinking" message="Preparing quiz questions..." />
      ) : error ? (
        <MascotStatus state="wrong" title="Connection Error" message={error} />
      ) : isFinished ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-8 text-center space-y-6 animate-pop">
          <div className="flex justify-center">
            <Mascot state={passedQuiz ? "celebrating" : "encouraging"} size={180} />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#E5F5EC] text-[#16A36A] px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              Quiz Complete
            </span>
            <h2 className="text-3xl font-extrabold text-[#172B4D] mt-3">Final Score: {score} / {questions.length}</h2>
            <p className="text-sm text-[#263449]/75 mt-1">You earned +{xpEarned} XP in this challenge!</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={loadQuiz}
              className="duolingo-btn inline-flex items-center gap-2 bg-[#16A36A] hover:bg-[#128556] text-white font-extrabold px-6 py-3 rounded-xl shadow-button"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry New Quiz</span>
            </button>
            <Link to="/dashboard" className="px-6 py-3 rounded-xl font-bold text-sm bg-slate-100 hover:bg-slate-200 text-[#172B4D] transition">
              Back to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <QuestionCard
          question={questions[index]}
          onSubmitAnswer={handleSubmit}
          onNext={() => setIndex((i) => i + 1)}
          isLastQuestion={index === questions.length - 1}
          submitting={submitting}
        />
      )}
    </AppLayout>
  );
}

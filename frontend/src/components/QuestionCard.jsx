import React, { useState, useEffect } from "react";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import CodeBlock from "./CodeBlock";
import Mascot from "./Mascot";

const TYPE_LABELS = {
  multiple_choice: "Multiple Choice",
  fill_blank: "Fill in the Blank",
  true_false: "True or False",
  predict_output: "Predict the Output",
  arrange_blocks: "Arrange Code Blocks",
};

export default function QuestionCard({
  question,
  onSubmitAnswer,
  onNext,
  isLastQuestion,
  submitting,
}) {
  const [selected, setSelected] = useState(null);
  const [arrangedBlocks, setArrangedBlocks] = useState([]);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setSelected(null);
    setArrangedBlocks([]);
    setFeedback(null);
  }, [question.id]);

  const isArrange = question.type === "arrange_blocks";
  const remainingBlocks = isArrange
    ? question.options.filter((opt) => !arrangedBlocks.includes(opt))
    : [];

  const canCheck = isArrange
    ? arrangedBlocks.length === question.options.length
    : selected !== null;

  const handleCheck = async () => {
    if (!canCheck || feedback || submitting) return;
    const answerToSend = isArrange ? arrangedBlocks : selected;
    const result = await onSubmitAnswer(question.id, answerToSend);
    setFeedback(result);
  };

  const handleAddBlock = (block) => {
    if (feedback) return;
    setArrangedBlocks((prev) => [...prev, block]);
  };

  const handleRemoveBlock = (block) => {
    if (feedback) return;
    setArrangedBlocks((prev) => prev.filter((item) => item !== block));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 sm:p-8 animate-fadeSlideUp">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-[#E5F5EC] text-[#16A36A] px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          {TYPE_LABELS[question.type] || "Challenge"}
        </span>
        <span className="text-xs font-bold text-[#263449]/60">+10 XP</span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 mb-4">
        <div className="shrink-0 -mb-2">
          <Mascot state={feedback ? (feedback.correct ? "correct" : "wrong") : "thinking"} size={88} />
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-[#172B4D]">{question.prompt}</h3>
      </div>

      {question.code && (
        <div className="mb-6">
          <CodeBlock code={question.code} title="Question Code" />
        </div>
      )}

      {/* Arrange Code Blocks UI */}
      {isArrange ? (
        <div className="space-y-4">
          <div className="min-h-[112px] rounded-2xl border-2 border-dashed border-slate-300 bg-[#F7F9FC] p-4 space-y-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#263449]/55">
                Your Code Order (click a block to remove)
              </span>
              {arrangedBlocks.length > 0 && !feedback && (
                <button
                  type="button"
                  onClick={() => setArrangedBlocks([])}
                  className="text-xs font-semibold text-[#263449]/60 hover:text-[#172B4D] inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>

            {arrangedBlocks.length === 0 ? (
              <p className="text-sm text-slate-400 py-4 text-center">
                Click the code blocks below in the correct top-to-bottom order.
              </p>
            ) : (
              arrangedBlocks.map((block, index) => (
                <button
                  key={`${block}-${index}`}
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() => handleRemoveBlock(block)}
                  className="w-full text-left font-mono text-sm bg-[#172B4D] text-white px-4 py-2.5 rounded-xl border border-[#233D6B] hover:bg-[#1E3A68] transition flex items-center gap-3"
                >
                  <span className="text-xs text-[#FFC857] font-bold">{index + 1}.</span>
                  <span className="whitespace-pre">{block}</span>
                </button>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {remainingBlocks.map((block) => (
              <button
                key={block}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => handleAddBlock(block)}
                className="font-mono text-sm bg-white hover:bg-[#E5F5EC] text-[#172B4D] border-2 border-slate-200 hover:border-[#16A36A] px-4 py-2.5 rounded-xl font-medium transition shadow-sm"
              >
                <span className="whitespace-pre">{block}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Standard Options UI (Multiple Choice, Fill Blank, True/False, Predict Output) */
        <div
          className={`grid gap-3 ${
            question.type === "true_false" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {question.options.map((option, idx) => {
            const isSelected = selected === option;
            let cardStyle =
              "bg-white border-slate-200 hover:border-[#16A36A] hover:bg-[#F7F9FC] text-[#172B4D]";

            if (feedback) {
              if (option === feedback.correctAnswer) {
                cardStyle = "bg-[#E5F5EC] border-[#16A36A] text-[#128556]";
              } else if (isSelected && !feedback.correct) {
                cardStyle = "bg-rose-50 border-rose-400 text-rose-700 animate-shake";
              } else {
                cardStyle = "bg-slate-50 border-slate-200 text-slate-400";
              }
            } else if (isSelected) {
              cardStyle = "bg-[#E5F5EC] border-[#16A36A] text-[#172B4D] ring-2 ring-[#16A36A]/20";
            }

            return (
              <button
                key={option}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => setSelected(option)}
                className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 font-semibold text-sm sm:text-base transition-all flex items-center justify-between gap-3 ${cardStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#172B4D] text-xs font-bold flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="font-mono text-sm sm:text-base">{option}</span>
                </div>
                {feedback && option === feedback.correctAnswer && (
                  <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0" />
                )}
                {feedback && isSelected && !feedback.correct && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-6 rounded-2xl p-4 border-2 animate-pop ${
            feedback.correct
              ? "bg-[#E5F5EC] border-[#16A36A]/40 text-[#172B4D]"
              : "bg-rose-50 border-rose-300 text-rose-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.correct ? (
              <CheckCircle2 className="w-6 h-6 text-[#16A36A] shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="font-extrabold text-base">
                {feedback.correct
                  ? `Awesome! +${feedback.xpReward} XP`
                  : "Not quite right — try again next time, you've got this!"}
              </p>
              {!feedback.correct && (
                <p className="text-sm font-semibold">
                  Correct answer:{" "}
                  <span className="font-mono bg-white/80 px-2 py-0.5 rounded">
                    {Array.isArray(feedback.correctAnswer)
                      ? feedback.correctAnswer.join(" → ")
                      : feedback.correctAnswer}
                  </span>
                </p>
              )}
              <p className="text-sm opacity-90">{feedback.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="mt-6 flex justify-end">
        {!feedback ? (
          <button
            type="button"
            disabled={!canCheck || submitting}
            onClick={handleCheck}
            className={`duolingo-btn px-7 py-3 rounded-xl font-bold text-sm sm:text-base transition ${
              canCheck && !submitting
                ? "bg-[#16A36A] hover:bg-[#128556] text-white shadow-button"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            {submitting ? "Checking..." : "Check Answer"}
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="duolingo-btn inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm sm:text-base bg-[#172B4D] hover:bg-[#223B66] text-white transition"
          >
            <span>{isLastQuestion ? "Finish" : "Continue"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  Trophy,
  Flame,
  Code2,
  CheckCircle2,
  Sparkles,
  BookOpen,
  PlayCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CodeBlock from "../components/CodeBlock";
import Mascot from "../components/Mascot";
import MascotShowcase from "../components/MascotShowcase";

const FEATURES = [
  {
    icon: Code2,
    title: "Interactive Python Lessons",
    description:
      "Learn with bite-sized explanations, real code examples, and 5 engaging exercise types.",
    bg: "bg-[#E5F5EC]",
    color: "text-[#16A36A]",
  },
  {
    icon: Zap,
    title: "XP, Levels & Streaks",
    description:
      "Earn +10 XP for every right answer, build daily streaks, and climb from Beginner to Champion.",
    bg: "bg-[#FFF7E0]",
    color: "text-amber-600",
  },
  {
    icon: Trophy,
    title: "Unlockable Achievements",
    description:
      "Collect badges as you complete units, hit XP milestones, and master Python fundamentals.",
    bg: "bg-sky-50",
    color: "text-sky-600",
  },
  {
    icon: Flame,
    title: "Instant Smart Feedback",
    description:
      "Get immediate answer validation from our Python Flask API with clear beginner explanations.",
    bg: "bg-rose-50",
    color: "text-rose-600",
  },
];

const COURSE_UNITS = [
  { num: 1, title: "Python Basics", desc: "print(), syntax & output" },
  { num: 2, title: "Variables & Data Types", desc: "Strings, ints, floats & booleans" },
  { num: 3, title: "Operators", desc: "Arithmetic, comparison & logic" },
  { num: 4, title: "Conditionals", desc: "if, elif & else decisions" },
  { num: 5, title: "Loops", desc: "for, while & range()" },
  { num: 6, title: "Lists", desc: "Indexing & append()" },
  { num: 7, title: "Functions", desc: "def, parameters & return" },
];

export default function LandingPage({ progress, levelInfo }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC]">
      <Navbar progress={progress} levelInfo={levelInfo} variant="landing" />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="min-w-0 space-y-6 animate-fadeSlideUp">
            <div className="inline-flex items-center gap-2 bg-[#E5F5EC] text-[#16A36A] px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Interactive Python Learning Game</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#172B4D] tracking-tight leading-[1.1]">
              Learn Python. <br />
              <span className="text-[#16A36A]">Play.</span> Level Up.
            </h1>

            <p className="text-base sm:text-lg text-[#263449]/80 max-w-xl leading-relaxed">
              Master Python programming from scratch through short interactive lessons, coding
              puzzles, quizzes, XP points, daily streaks, and unlockable achievements.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/dashboard"
                className="duolingo-btn inline-flex items-center gap-2.5 bg-[#16A36A] hover:bg-[#128556] text-white font-extrabold text-base px-7 py-4 rounded-2xl shadow-button"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#172B4D] border-2 border-slate-200 font-bold text-base px-6 py-3.5 rounded-2xl transition"
              >
                <PlayCircle className="w-5 h-5 text-[#16A36A]" />
                <span>View Learning Path</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-sm font-semibold text-[#263449]/75">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />7 Structured Units
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />
                42+ Interactive Questions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />
                100% Beginner Friendly
              </span>
            </div>
          </div>

          {/* Hero Illustration Card */}
          <div className="min-w-0 relative animate-fadeSlideUp pb-6">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#16A36A]/15 via-[#FFC857]/20 to-sky-200/20 rounded-[2rem] blur-2xl" />
            <div className="relative z-10 flex items-end justify-end gap-2 -mb-3 pr-6 sm:pr-4">
              <div className="mb-10 bg-white border border-slate-200 rounded-2xl rounded-br-sm shadow-card px-4 py-2 text-xs sm:text-sm font-bold text-[#172B4D]">
                Hi, I'm Pip! Let's learn Python together.
              </div>
              <div className="shrink-0">
                <Mascot state="greeting" size={110} />
              </div>
            </div>
            <div className="relative bg-white rounded-3xl p-6 shadow-soft border border-slate-200/80 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#16A36A] text-white flex items-center justify-center font-extrabold">
                    Py
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#263449]/60">UNIT 1 • LESSON 1</p>
                    <p className="text-sm font-extrabold text-[#172B4D]">Hello, Python!</p>
                  </div>
                </div>
                <span className="bg-[#FFF7E0] text-[#172B4D] border border-[#FFC857] text-xs font-extrabold px-3 py-1 rounded-full">
                  +20 XP Bonus
                </span>
              </div>

              <CodeBlock
                title="lesson_1.py"
                code={'name = "Python"\nfor i in range(3):\n    print("Level Up with " + name)'}
              />

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#E5F5EC] rounded-2xl p-3 text-center">
                  <p className="text-lg font-extrabold text-[#16A36A]">+10 XP</p>
                  <p className="text-[11px] font-semibold text-[#263449]/70">Per Answer</p>
                </div>
                <div className="bg-[#FFF7E0] rounded-2xl p-3 text-center">
                  <p className="text-lg font-extrabold text-[#172B4D]">5 Levels</p>
                  <p className="text-[11px] font-semibold text-[#263449]/70">To Champion</p>
                </div>
                <div className="bg-slate-100 rounded-2xl p-3 text-center">
                  <p className="text-lg font-extrabold text-[#172B4D]">7 Badges</p>
                  <p className="text-[11px] font-semibold text-[#263449]/70">To Unlock</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
              Why PyQuest
            </span>
            <h2 className="text-3xl font-extrabold text-[#172B4D] mt-2">
              Designed to make coding addictive
            </h2>
            <p className="text-[#263449]/75 mt-2">
              Inspired by Duolingo’s proven learning loop, built specifically for Python beginners.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-[#F7F9FC] rounded-2xl p-6 border border-slate-200/70 hover:-translate-y-1 transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center mb-4`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-bold text-lg text-[#172B4D]">{f.title}</h3>
                <p className="text-sm text-[#263449]/75 mt-2 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
              Simple Workflow
            </span>
            <h2 className="text-3xl font-extrabold text-[#172B4D] mt-2">How It Works</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Pick a Lesson",
                desc: "Follow the guided vertical path from Python Basics all the way to Functions.",
              },
              {
                step: "02",
                title: "Solve Interactive Exercises",
                desc: "Answer multiple choice, fill-in-the-blank, predict output, and code-ordering puzzles.",
              },
              {
                step: "03",
                title: "Earn XP & Unlock Badges",
                desc: "Watch your XP, streak, and level grow automatically with progress saved in your browser.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 shadow-card border border-slate-200/70 relative"
              >
                <span className="inline-block text-xs font-extrabold bg-[#172B4D] text-[#FFC857] px-3 py-1 rounded-full mb-4">
                  STEP {item.step}
                </span>
                <h3 className="text-xl font-bold text-[#172B4D]">{item.title}</h3>
                <p className="text-sm text-[#263449]/75 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Pip */}
      <section id="mascot" className="py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
              Your Learning Companion
            </span>
            <h2 className="text-3xl font-extrabold text-[#172B4D] mt-2">Meet Pip, your Python teacher</h2>
            <p className="text-[#263449]/75 mt-2">
              Pip is your friendly Python teacher. She cheers when you are right, encourages you
              when you are not, and celebrates every level you reach. Tap a mood to see her in action!
            </p>
          </div>
          <MascotShowcase />
        </div>
      </section>

      {/* Course Overview */}
      <section id="curriculum" className="py-16 bg-[#F7F9FC] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">
                7-Unit Curriculum
              </span>
              <h2 className="text-3xl font-extrabold text-[#172B4D] mt-1">
                What You Will Master
              </h2>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#16A36A] hover:underline"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COURSE_UNITS.map((u) => (
              <div
                key={u.num}
                className="rounded-2xl p-5 bg-[#F7F9FC] border border-slate-200/80 hover:border-[#16A36A] transition"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#16A36A] mb-2">
                  <BookOpen className="w-4 h-4" />
                  <span>UNIT {u.num}</span>
                </div>
                <h3 className="font-bold text-base text-[#172B4D]">{u.title}</h3>
                <p className="text-xs text-[#263449]/75 mt-1">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}



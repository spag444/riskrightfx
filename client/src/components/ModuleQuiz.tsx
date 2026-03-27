// ============================================================
// MODULE QUIZ — RiskRight FX CFD Trading Course
// Renders after the final page of each module
// Multiple choice with instant feedback and score summary
// ============================================================

import { useState } from "react";
import { CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight } from "lucide-react";
import { ModuleQuiz as ModuleQuizType } from "@/lib/quizData";

interface Props {
  quiz: ModuleQuizType;
  moduleName: string;
  onComplete: () => void;
}

type QuestionState = "unanswered" | "correct" | "incorrect";

export default function ModuleQuiz({ quiz, moduleName, onComplete }: Props) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [questionState, setQuestionState] = useState<QuestionState>("unanswered");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const question = quiz.questions[currentQ];
  const total = quiz.questions.length;
  const isLast = currentQ === total - 1;

  const handleSelect = (idx: number) => {
    if (questionState !== "unanswered") return;
    setSelected(idx);
    const correct = idx === question.correctIndex;
    setQuestionState(correct ? "correct" : "incorrect");
    if (correct) setScore((s) => s + 1);
    setAnswers((prev) => [...prev, correct]);
  };

  const handleNext = () => {
    if (isLast) {
      setFinished(true);
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setQuestionState("unanswered");
    }
  };

  const handleRetry = () => {
    setCurrentQ(0);
    setSelected(null);
    setQuestionState("unanswered");
    setScore(0);
    setFinished(false);
    setAnswers([]);
  };

  const passMark = Math.ceil(total * 0.6);
  const passed = score >= passMark;

  if (finished) {
    return (
      <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "#E8E5DE" }}>
        {/* Header */}
        <div className="px-6 py-5 text-center" style={{ background: passed ? "linear-gradient(135deg, #1A1A2E 0%, #2A2A4E 100%)" : "#1A1A2E" }}>
          <Trophy className="w-10 h-10 mx-auto mb-3" style={{ color: passed ? "#C9A84C" : "#888" }} />
          <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#FFF" }}>
            {passed ? "Quiz Passed!" : "Keep Practising"}
          </h3>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
            {moduleName}
          </p>
        </div>

        {/* Score */}
        <div className="px-6 py-6 text-center" style={{ background: "#FAFAF7" }}>
          <div className="text-5xl font-black mb-1" style={{ fontFamily: "'Playfair Display', serif", color: passed ? "#C9A84C" : "#E05252" }}>
            {score}/{total}
          </div>
          <p className="text-sm mb-6" style={{ color: "#888" }}>
            {passed
              ? `Excellent! You scored ${Math.round((score / total) * 100)}% — module knowledge confirmed.`
              : `You scored ${Math.round((score / total) * 100)}%. Review the module and try again.`}
          </p>

          {/* Answer breakdown */}
          <div className="flex justify-center gap-2 mb-6">
            {answers.map((correct, i) => (
              <div key={i} className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: correct ? "#22C55E" : "#EF4444" }}>
                {i + 1}
              </div>
            ))}
          </div>

          <div className="flex gap-3 justify-center">
            <button onClick={handleRetry}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold"
              style={{ borderColor: "#DDD", color: "#555" }}>
              <RotateCcw className="w-4 h-4" />
              Retry Quiz
            </button>
            <button onClick={onComplete}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold"
              style={{ background: "#C9A84C", color: "#1A1A2E" }}>
              {passed ? "Complete Module" : "Continue Anyway"}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "#E8E5DE" }}>
      {/* Quiz header */}
      <div className="px-6 py-4 flex items-center justify-between"
        style={{ background: "#1A1A2E" }}>
        <div>
          <p className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#C9A84C" }}>
            Module Quiz
          </p>
          <p className="text-sm font-semibold text-white">{moduleName}</p>
        </div>
        <div className="text-right">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
            Question {currentQ + 1} of {total}
          </span>
          <div className="flex gap-1 mt-1">
            {quiz.questions.map((_, i) => (
              <div key={i} className="h-1 rounded-full transition-all"
                style={{
                  width: "20px",
                  background: i < currentQ
                    ? (answers[i] ? "#22C55E" : "#EF4444")
                    : i === currentQ
                    ? "#C9A84C"
                    : "rgba(255,255,255,0.2)",
                }} />
            ))}
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="px-6 py-6" style={{ background: "#FAFAF7" }}>
        <p className="text-base font-semibold mb-5 leading-relaxed" style={{ color: "#1A1A2E" }}>
          {question.question}
        </p>

        <div className="space-y-3 mb-5">
          {question.options.map((option, idx) => {
            let bg = "#FFF";
            let border = "#DDD";
            let textColor = "#333";
            let icon = null;

            if (questionState !== "unanswered") {
              if (idx === question.correctIndex) {
                bg = "#F0FDF4";
                border = "#22C55E";
                textColor = "#166534";
                icon = <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#22C55E" }} />;
              } else if (idx === selected && idx !== question.correctIndex) {
                bg = "#FEF2F2";
                border = "#EF4444";
                textColor = "#991B1B";
                icon = <XCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#EF4444" }} />;
              }
            } else if (selected === idx) {
              bg = "rgba(201,168,76,0.08)";
              border = "#C9A84C";
            }

            return (
              <button key={idx} onClick={() => handleSelect(idx)}
                className="w-full text-left px-4 py-3 rounded-lg border flex items-center gap-3 transition-all text-sm font-medium"
                style={{ background: bg, borderColor: border, color: textColor, cursor: questionState !== "unanswered" ? "default" : "pointer" }}>
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs flex-shrink-0 font-bold"
                  style={{ borderColor: border, color: textColor }}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{option}</span>
                {icon}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {questionState !== "unanswered" && (
          <div className="rounded-lg px-4 py-3 mb-5 text-sm leading-relaxed"
            style={{ background: questionState === "correct" ? "#F0FDF4" : "#FEF2F2", color: questionState === "correct" ? "#166534" : "#991B1B", border: `1px solid ${questionState === "correct" ? "#BBF7D0" : "#FECACA"}` }}>
            <strong>{questionState === "correct" ? "Correct! " : "Not quite. "}</strong>
            {question.explanation}
          </div>
        )}

        {questionState !== "unanswered" && (
          <button onClick={handleNext}
            className="w-full py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2"
            style={{ background: "#C9A84C", color: "#1A1A2E" }}>
            {isLast ? "See Results" : "Next Question"}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

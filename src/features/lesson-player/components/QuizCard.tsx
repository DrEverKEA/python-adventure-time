import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { QuizExercise } from "@/curriculum/schema";
import { InlineCodeText } from "@/shared/ui/InlineCodeText";

interface QuizCardProps {
  exercise: QuizExercise;
  onComplete: () => void;
}

export function QuizCard({ exercise, onComplete }: QuizCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = selectedIndex === exercise.correctIndex;

  function handleCheck() {
    if (selectedIndex === null) return;
    setSubmitted(true);
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-white"><InlineCodeText text={exercise.prompt} /></h2>

      {exercise.codeSnippet && (
        <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-sm text-indigo-300">
          <code>{exercise.codeSnippet}</code>
        </pre>
      )}

      <div className="grid gap-3">
        {exercise.options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          let style =
            "border-slate-800 bg-slate-900 text-slate-200 hover:border-slate-600";

          if (submitted && idx === exercise.correctIndex) {
            style = "border-emerald-500 bg-emerald-500/15 text-emerald-300";
          } else if (submitted && isSelected && !isCorrect) {
            style = "border-rose-500 bg-rose-500/15 text-rose-300";
          } else if (isSelected) {
            style = "border-indigo-500 bg-indigo-500/15 text-white";
          }

          return (
            <button
              key={option}
              type="button"
              disabled={submitted}
              onClick={() => setSelectedIndex(idx)}
              className={`rounded-xl border px-4 py-3.5 text-left font-medium transition-colors ${style}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {submitted && (
        <div
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            isCorrect
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/40 bg-rose-500/10 text-rose-200"
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          )}
          <p>{exercise.explanation}</p>
        </div>
      )}

      <div className="flex justify-end">
        {!submitted ? (
          <button
            type="button"
            disabled={selectedIndex === null}
            onClick={handleCheck}
            className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Check Answer
          </button>
        ) : isCorrect ? (
          <button
            type="button"
            onClick={onComplete}
            className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
          >
            Continue →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setSelectedIndex(null);
            }}
            className="rounded-xl bg-slate-800 px-6 py-2.5 text-sm font-bold text-white hover:bg-slate-700"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { VisualizerExercise } from "@/curriculum/schema";
import { InlineCodeText } from "@/shared/ui/InlineCodeText";

interface AlgoVisualizerProps {
  exercise: VisualizerExercise;
  onComplete: () => void;
}

export function AlgoVisualizer({ exercise, onComplete }: AlgoVisualizerProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const step = exercise.steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === exercise.steps.length - 1;

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-white"><InlineCodeText text={exercise.prompt} /></h2>

      {/* Array & Pointer Visualization */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-wrap justify-center gap-3">
          {step.array.map((value, idx) => {
            const isHighlighted =
              step.highlightedIndices?.includes(idx) ?? false;
            const activePointers = Object.entries(step.pointers ?? {})
              .filter(([, pointerIdx]) => pointerIdx === idx)
              .map(([name]) => name);

            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 font-mono text-lg font-bold transition-colors ${
                    isHighlighted
                      ? "border-amber-400 bg-amber-500/20 text-amber-300"
                      : "border-slate-700 bg-slate-800 text-white"
                  }`}
                >
                  {value}
                </div>
                <span className="text-xs text-slate-500">{idx}</span>
                <div className="flex min-h-5 gap-1">
                  {activePointers.map((name) => (
                    <span
                      key={name}
                      className="rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-xs font-bold text-white"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-slate-300">
          {step.explanation}
        </p>
      </div>

      {/* Code with Active Line Highlight */}
      <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-sm">
        {exercise.codeLines.map((line, i) => {
          const lineNumber = i + 1;
          const isActive = lineNumber === step.activeLine;

          return (
            <div
              key={lineNumber}
              className={`flex gap-4 rounded px-2 py-0.5 ${
                isActive ? "bg-indigo-500/25 text-white" : "text-slate-400"
              }`}
            >
              <span className="w-5 select-none text-right text-slate-600">
                {lineNumber}
              </span>
              <code>{line}</code>
            </div>
          );
        })}
      </pre>

      {/* Step Controls */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={isFirst}
          onClick={() => setStepIndex((i) => i - 1)}
          className="flex items-center gap-1 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </button>

        <span className="text-xs font-medium text-slate-400">
          Step {stepIndex + 1} of {exercise.steps.length}
        </span>

        {isLast ? (
          <button
            type="button"
            onClick={onComplete}
            className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
          >
            Got it →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStepIndex((i) => i + 1)}
            className="flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-500"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

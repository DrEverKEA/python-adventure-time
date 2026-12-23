import { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { curriculum } from "@/curriculum";
import { useProgressStore } from "../progressStore";

interface ProgressDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

function getRank(xp: number): string {
  if (xp >= 200) return "Algorithm Master";
  if (xp >= 100) return "Pythonista";
  if (xp >= 40) return "Apprentice";
  return "Novice";
}

export function ProgressDrawer({ isOpen, onClose }: ProgressDrawerProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const { xp, streak, completedLessonIds, resetProgress } = useProgressStore();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalLessons = curriculum.reduce(
    (sum, section) => sum + section.lessons.length,
    0,
  );
  const completedCount = completedLessonIds.length;
  const percent =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  function handleReset() {
    resetProgress();
    setConfirmReset(false);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Progress and Profile"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-sm flex-col border-l border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">Your Progress</h2>
          </div>
          <button
            type="button"
            aria-label="Close progress drawer"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* XP & Rank Card */}
        <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Current Rank
              </p>
              <p className="mt-0.5 text-xl font-bold text-white">
                {getRank(xp)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-full border border-orange-500/40 bg-slate-950/60 px-2.5 py-1.5 text-sm font-bold text-orange-400">
                <Flame className="h-4 w-4" />
                {streak}d
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-slate-950/60 px-3 py-1.5 text-sm font-bold text-amber-300">
                <Sparkles className="h-4 w-4" />
                {xp} XP
              </div>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs text-slate-300">
              <span>Overall Completion</span>
              <span className="font-semibold text-white">
                {completedCount} / {totalLessons} ({percent}%)
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Per-Section Breakdown */}
        <div className="mt-6 flex-1 space-y-3 overflow-y-auto">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Sections
          </h3>
          {curriculum.map((section) => {
            const done = section.lessons.filter((l) =>
              completedLessonIds.includes(l.id),
            ).length;
            const total = section.lessons.length;
            const isComplete = done === total;

            return (
              <div
                key={section.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-white">
                    {section.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    {done} of {total} lessons completed
                  </p>
                </div>
                {isComplete && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                )}
              </div>
            );
          })}
        </div>

        {/* Reset Progress (Two-Step Confirmation) */}
        <div className="mt-6 border-t border-slate-800 pt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </button>
          ) : (
            <div className="space-y-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3">
              <p className="text-center text-xs text-rose-200">
                Reset all XP and completed lessons?
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 rounded-lg bg-slate-800 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 rounded-lg bg-rose-600 py-1.5 text-xs font-bold text-white hover:bg-rose-500"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

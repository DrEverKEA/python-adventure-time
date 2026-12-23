import { useState } from "react";
import { ArrowLeft, Flame, Sparkles, Trophy } from "lucide-react";
import type { Lesson } from "@/curriculum/schema";
import { useProgressStore } from "@/features/progress";
import { QuizCard } from "./QuizCard";
import { AlgoVisualizer } from "./AlgoVisualizer";
import { CodeChallenge } from "./CodeChallenge";

interface LessonPlayerProps {
  lesson: Lesson;
  onExit: () => void;
}

export function LessonPlayer({ lesson, onExit }: LessonPlayerProps) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [wasReplay, setWasReplay] = useState(false);

  const completeLesson = useProgressStore((state) => state.completeLesson);
  const isLessonCompleted = useProgressStore(
    (state) => state.isLessonCompleted,
  );
  const streak = useProgressStore((state) => state.streak);

  const totalExercises = lesson.exercises.length;
  const currentExercise = lesson.exercises[exerciseIndex];
  const progressPercent = isFinished
    ? 100
    : Math.round((exerciseIndex / totalExercises) * 100);

  function handleExerciseComplete() {
    if (exerciseIndex + 1 < totalExercises) {
      setExerciseIndex((i) => i + 1);
    } else {
      setWasReplay(isLessonCompleted(lesson.id));
      completeLesson(lesson.id, lesson.xpReward);
      setIsFinished(true);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      {/* Top Bar + Progress */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onExit}
          aria-label="Back to Adventure Map"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <span className="text-xs font-semibold text-slate-400">
          {isFinished ? totalExercises : exerciseIndex + 1}/{totalExercises}
        </span>
      </div>

      {/* Completion Screen or Active Exercise */}
      {isFinished ? (
        <div className="flex flex-col items-center rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <Trophy className="h-9 w-9" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-white">
            Lesson Complete!
          </h2>
          <p className="mt-1 text-sm text-slate-300">{lesson.title}</p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {wasReplay ? (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-4 py-1.5 text-sm font-bold text-emerald-300">
                Practice Complete
              </span>
            ) : (
              <span className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-4 py-1.5 text-sm font-bold text-amber-400">
                <Sparkles className="h-4 w-4" />+{lesson.xpReward} XP Earned
              </span>
            )}

            <span className="flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/15 px-4 py-1.5 text-sm font-bold text-orange-400">
              <Flame className="h-4 w-4" />
              {streak} Day Streak
            </span>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="mt-8 cursor-pointer rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-500"
          >
            Back to Adventure Map
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          {currentExercise.type === "quiz" && (
            <QuizCard
              key={currentExercise.id}
              exercise={currentExercise}
              onComplete={handleExerciseComplete}
            />
          )}
          {currentExercise.type === "visualizer" && (
            <AlgoVisualizer
              key={currentExercise.id}
              exercise={currentExercise}
              onComplete={handleExerciseComplete}
            />
          )}
          {currentExercise.type === "code" && (
            <CodeChallenge
              key={currentExercise.id}
              exercise={currentExercise}
              onComplete={handleExerciseComplete}
            />
          )}
        </div>
      )}
    </div>
  );
}

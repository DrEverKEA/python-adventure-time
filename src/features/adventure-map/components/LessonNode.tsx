import { motion } from "motion/react";
import { Check, Lock, Play } from "lucide-react";
import type { Lesson } from "@/curriculum/schema";

export type NodeStatus = "completed" | "unlocked" | "locked";

interface LessonNodeProps {
  lesson: Lesson;
  status: NodeStatus;
  index: number;
  onSelect: (lessonId: string) => void;
}

export function LessonNode({
  lesson,
  status,
  index,
  onSelect,
}: LessonNodeProps) {
  const isLocked = status === "locked";

  // Gentle horizontal stagger for that Duolingo winding-path feel
  const offsets = [
    "translate-x-0",
    "translate-x-8",
    "translate-x-0",
    "-translate-x-8",
  ];
  const offsetClass = offsets[index % offsets.length];

  const circleStyles: Record<NodeStatus, string> = {
    completed:
      "bg-emerald-500 border-emerald-700 text-white shadow-emerald-900/30",
    unlocked:
      "bg-indigo-500 border-indigo-700 text-white shadow-indigo-900/40 ring-4 ring-indigo-500/30",
    locked: "bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed",
  };

  return (
    <div className={`flex flex-col items-center ${offsetClass}`}>
      <motion.button
        type="button"
        disabled={isLocked}
        onClick={() => onSelect(lesson.id)}
        whileHover={isLocked ? undefined : { scale: 1.07 }}
        whileTap={isLocked ? undefined : { scale: 0.94 }}
        aria-label={`${lesson.title} (${status})`}
        className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-4 shadow-lg transition-colors ${circleStyles[status]}`}
      >
        {status === "completed" && <Check className="h-9 w-9 stroke-[3]" />}
        {status === "unlocked" && (
          <Play className="ml-1 h-8 w-8 fill-current" />
        )}
        {status === "locked" && <Lock className="h-7 w-7" />}
      </motion.button>

      <div className="mt-3 text-center">
        <p
          className={`text-sm font-bold ${isLocked ? "text-slate-500" : "text-slate-100"}`}
        >
          {lesson.title}
        </p>
        <p className="text-xs text-slate-400">+{lesson.xpReward} XP</p>
      </div>
    </div>
  );
}

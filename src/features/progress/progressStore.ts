import { create } from "zustand";
import { persist } from "zustand/middleware";

export function getLocalDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function calculateNextStreak(
  lastActiveDate: string | null,
  currentStreak: number,
  today: string,
): number {
  if (!lastActiveDate) return 1;
  if (lastActiveDate === today) return Math.max(currentStreak, 1);

  const [y, m, d] = today.split("-").map(Number);
  const yesterday = new Date(y, m - 1, d - 1);
  if (lastActiveDate === getLocalDateString(yesterday)) {
    return currentStreak + 1;
  }

  return 1;
}

export interface ProgressState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  completedLessonIds: string[];
  completeLesson: (lessonId: string, xpReward: number) => void;
  isLessonCompleted: (lessonId: string) => boolean;
  resetProgress: () => void;
}

const initialState = {
  xp: 0,
  streak: 0,
  lastActiveDate: null as string | null,
  completedLessonIds: [] as string[],
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      completeLesson: (lessonId, xpReward) => {
        const { completedLessonIds, xp, streak, lastActiveDate } = get();
        const today = getLocalDateString();
        const nextStreak = calculateNextStreak(lastActiveDate, streak, today);

        // Idempotency guard: still update daily streak on replay, but don't award duplicate XP
        if (completedLessonIds.includes(lessonId)) {
          set({ streak: nextStreak, lastActiveDate: today });
          return;
        }

        set({
          xp: xp + xpReward,
          streak: nextStreak,
          lastActiveDate: today,
          completedLessonIds: [...completedLessonIds, lessonId],
        });
      },

      isLessonCompleted: (lessonId) => {
        return get().completedLessonIds.includes(lessonId);
      },

      resetProgress: () => set({ ...initialState }),
    }),
    {
      name: "python-adventure-time-progress",
    },
  ),
);

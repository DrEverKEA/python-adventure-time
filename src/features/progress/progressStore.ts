import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ProgressState {
  xp: number;
  completedLessonIds: string[];
  completeLesson: (lessonId: string, xpReward: number) => void;
  isLessonCompleted: (lessonId: string) => boolean;
  resetProgress: () => void;
}

const initialState = {
  xp: 0,
  completedLessonIds: [] as string[],
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      completeLesson: (lessonId, xpReward) => {
        const { completedLessonIds, xp } = get();

        // Idempotency guard: don't award duplicate XP on lesson replay
        if (completedLessonIds.includes(lessonId)) {
          return;
        }

        set({
          xp: xp + xpReward,
          completedLessonIds: [...completedLessonIds, lessonId],
        });
      },

      isLessonCompleted: (lessonId) => {
        return get().completedLessonIds.includes(lessonId);
      },

      resetProgress: () => set({ completedLessonIds: [], xp: 0 }),
    }),
    {
      name: "python-adventure-time-progress", // localStorage key
    },
  ),
);

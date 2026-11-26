import { describe, it, expect, beforeEach } from "vitest";
import { useProgressStore } from "@/features/progress";

describe("useProgressStore", () => {
  beforeEach(() => {
    localStorage.clear();
    useProgressStore.getState().resetProgress();
  });

  it("starts with 0 XP and no completed lessons", () => {
    const state = useProgressStore.getState();
    expect(state.xp).toBe(0);
    expect(state.completedLessonIds).toEqual([]);
  });

  it("awards XP and records lesson ID when completing a lesson", () => {
    useProgressStore.getState().completeLesson("lesson-01-variables", 20);

    const state = useProgressStore.getState();
    expect(state.xp).toBe(20);
    expect(state.isLessonCompleted("lesson-01-variables")).toBe(true);
  });

  it("does not award duplicate XP if the same lesson is completed twice", () => {
    const store = useProgressStore.getState();
    store.completeLesson("lesson-01-variables", 20);
    store.completeLesson("lesson-01-variables", 20);

    const state = useProgressStore.getState();
    expect(state.xp).toBe(20);
    expect(state.completedLessonIds).toHaveLength(1);
  });

  it("resets XP and completed lessons cleanly", () => {
    const store = useProgressStore.getState();
    store.completeLesson("lesson-01-variables", 20);
    store.resetProgress();

    const state = useProgressStore.getState();
    expect(state.xp).toBe(0);
    expect(state.completedLessonIds).toEqual([]);
  });
});

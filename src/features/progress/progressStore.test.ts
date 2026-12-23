import { describe, it, expect, beforeEach } from "vitest";
import { useProgressStore } from "@/features/progress";
import { calculateNextStreak } from "./progressStore";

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

describe("calculateNextStreak", () => {
  it("starts at 1 on first-ever activity", () => {
    expect(calculateNextStreak(null, 0, "2026-12-23")).toBe(1);
  });

  it("keeps the same streak when active again on the same day", () => {
    expect(calculateNextStreak("2026-12-23", 4, "2026-12-23")).toBe(4);
  });

  it("increments streak on consecutive days", () => {
    expect(calculateNextStreak("2026-12-22", 4, "2026-12-23")).toBe(5);
  });

  it("resets streak to 1 if a day was missed", () => {
    expect(calculateNextStreak("2026-12-20", 7, "2026-12-23")).toBe(1);
  });
});
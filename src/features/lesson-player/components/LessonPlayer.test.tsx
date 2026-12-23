import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Lesson } from "@/curriculum/schema";
import { useProgressStore } from "@/features/progress";
import { LessonPlayer } from "./LessonPlayer";

vi.mock("./QuizCard", () => ({
  QuizCard: ({ onComplete }: { onComplete: () => void }) => (
    <button type="button" onClick={onComplete}>
      Complete Exercise
    </button>
  ),
}));

const sampleLesson: Lesson = {
  id: "lesson-test-01",
  title: "Test Lesson",
  description: "A test lesson",
  xpReward: 40,
  exercises: [
    {
      id: "ex-test-quiz",
      type: "quiz",
      prompt: "1 + 1?",
      options: ["1", "2"],
      correctIndex: 1,
      explanation: "It is 2.",
    },
  ],
};

describe("LessonPlayer", () => {
  beforeEach(() => {
    localStorage.clear();
    useProgressStore.getState().resetProgress();
  });

  it("shows XP earned and streak on first completion", async () => {
    const user = userEvent.setup();
    const onExit = vi.fn();

    render(<LessonPlayer lesson={sampleLesson} onExit={onExit} />);

    await user.click(
      screen.getByRole("button", { name: /complete exercise/i }),
    );

    expect(screen.getByText("Lesson Complete!")).toBeInTheDocument();
    expect(screen.getByText("+40 XP Earned")).toBeInTheDocument();
    expect(screen.getByText("1 Day Streak")).toBeInTheDocument();

    await user.click(screen.getByText("Back to Adventure Map"));
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it("shows Practice Complete instead of duplicate XP on replay", async () => {
    const user = userEvent.setup();
    useProgressStore.getState().completeLesson(sampleLesson.id, 40);

    render(<LessonPlayer lesson={sampleLesson} onExit={vi.fn()} />);

    await user.click(
      screen.getByRole("button", { name: /complete exercise/i }),
    );

    expect(screen.getByText("Practice Complete")).toBeInTheDocument();
    expect(screen.queryByText("+40 XP Earned")).not.toBeInTheDocument();
  });
});

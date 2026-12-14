import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { QuizExercise } from "@/curriculum/schema";
import { QuizCard } from "./QuizCard";

const sampleQuiz: QuizExercise = {
  id: "ex-test-quiz",
  type: "quiz",
  prompt: "What does `len([1, 2, 3])` return?",
  options: ["2", "3", "4"],
  correctIndex: 1,
  explanation: "The list has 3 elements.",
};

describe("QuizCard", () => {
  it("lets the user retry after selecting a wrong answer", async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();

    render(<QuizCard exercise={sampleQuiz} onComplete={onComplete} />);

    await user.click(screen.getByRole("button", { name: "2" }));
    await user.click(screen.getByRole("button", { name: "Check Answer" }));

    expect(screen.getByText("The list has 3 elements.")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Try Again" }),
    ).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("calls onComplete after selecting the correct answer and clicking Continue", async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();

    render(<QuizCard exercise={sampleQuiz} onComplete={onComplete} />);

    await user.click(screen.getByRole("button", { name: "3" }));
    await user.click(screen.getByRole("button", { name: "Check Answer" }));
    await user.click(screen.getByRole("button", { name: "Continue →" }));

    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

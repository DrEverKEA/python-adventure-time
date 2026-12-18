import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { CodeExercise } from "@/curriculum/schema";
import { CodeChallenge } from "./CodeChallenge";

vi.mock("@/features/python-runner", () => ({
  usePythonRunner: () => ({
    isReady: true,
    isRunning: false,
    initError: null,
    runPython: vi.fn(),
  }),
}));

const sampleExercise: CodeExercise = {
  id: "ex-test-code",
  type: "code",
  prompt: "Return `42` from `answer()`.",
  starterCode: "def answer():\n    pass\n",
  solutionCode: "def answer():\n    return 42\n",
  testCode: "assert answer() == 42",
  hints: ["Use the `return` keyword."],
};

describe("CodeChallenge", () => {
  it("toggles the reference solution panel when Show Solution is clicked", async () => {
    const user = userEvent.setup();

    render(<CodeChallenge exercise={sampleExercise} onComplete={vi.fn()} />);

    expect(screen.queryByText("Reference Solution")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /show solution/i }));
    expect(screen.getByText("Reference Solution")).toBeInTheDocument();
    expect(screen.getByText(/return 42/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /hide solution/i }));
    expect(screen.queryByText("Reference Solution")).not.toBeInTheDocument();
  });
});

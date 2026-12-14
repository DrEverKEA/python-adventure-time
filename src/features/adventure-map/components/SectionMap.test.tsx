import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SectionMap } from "./SectionMap";
import { useProgressStore } from "@/features/progress";

describe("SectionMap", () => {
  beforeEach(() => {
    localStorage.clear();
    useProgressStore.getState().resetProgress();
  });

  it("unlocks Lesson 1 and keeps Lesson 2 locked initially", async () => {
    const user = userEvent.setup();
    const onSelectLesson = vi.fn();

    render(<SectionMap onSelectLesson={onSelectLesson} />);

    const lesson1 = screen.getByRole("button", {
      name: "Variables & Print (unlocked)",
    });
    const lesson2 = screen.getByRole("button", {
      name: "Loops & Lists (locked)",
    });

    expect(lesson1).toBeEnabled();
    expect(lesson2).toBeDisabled();

    await user.click(lesson1);
    expect(onSelectLesson).toHaveBeenCalledWith("lesson-01-variables");
  });

  it("unlocks Lesson 2 once Lesson 1 is completed", () => {
    useProgressStore.getState().completeLesson("lesson-01-variables", 20);

    render(<SectionMap onSelectLesson={vi.fn()} />);

    const lesson1 = screen.getByRole("button", {
      name: "Variables & Print (completed)",
    });
    const lesson2 = screen.getByRole("button", {
      name: "Loops & Lists (unlocked)",
    });

    expect(lesson1).toBeEnabled();
    expect(lesson2).toBeEnabled();
  });
});

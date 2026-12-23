import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useProgressStore } from "../progressStore";
import { ProgressDrawer } from "./ProgressDrawer";

describe("ProgressDrawer", () => {
  beforeEach(() => {
    useProgressStore.setState({
      xp: 50,
      completedLessonIds: ["lesson-01-variables", "lesson-02-loops"],
    });
  });

  it("displays current XP, rank, and resets progress after confirmation", async () => {
    const user = userEvent.setup();

    render(<ProgressDrawer isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByText("50 XP")).toBeInTheDocument();
    expect(screen.getByText("Apprentice")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /reset progress/i }));
    await user.click(screen.getByRole("button", { name: /confirm reset/i }));

    expect(useProgressStore.getState().xp).toBe(0);
    expect(useProgressStore.getState().completedLessonIds).toHaveLength(0);
  });

  it("closes when the Escape key is pressed", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(<ProgressDrawer isOpen={true} onClose={onClose} />);
    await user.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MobileKeyBar } from "./MobileKeyBar";

describe("MobileKeyBar", () => {
  it("inserts 4 spaces when Tab is clicked and symbols for other keys", async () => {
    const user = userEvent.setup();
    const onInsert = vi.fn();

    render(<MobileKeyBar onInsert={onInsert} />);

    await user.click(screen.getByRole("button", { name: "Insert 4 spaces" }));
    expect(onInsert).toHaveBeenCalledWith("    ");

    await user.click(screen.getByRole("button", { name: "Insert colon" }));
    expect(onInsert).toHaveBeenCalledWith(":");
  });
});

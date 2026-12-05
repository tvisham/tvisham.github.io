import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { extracurriculars } from "../data/extracurriculars";
import { Extracurriculars } from "./Extracurriculars";

const getThreadButton = (org: string) =>
  screen.getByRole("button", { name: new RegExp(`^${org}`) });

describe("Extracurriculars", () => {
  it("selects the first organization by default", () => {
    render(<Extracurriculars />);
    const [first] = extracurriculars;

    expect(getThreadButton(first!.org)).toHaveAttribute("aria-pressed", "true");
  });

  it.each(extracurriculars)("shows the $org conversation when clicked", async (item) => {
    const user = userEvent.setup();
    render(<Extracurriculars />);

    await user.click(getThreadButton(item.org));

    for (const other of extracurriculars) {
      expect(getThreadButton(other.org)).toHaveAttribute(
        "aria-pressed",
        String(other.id === item.id),
      );
    }

    const conversation = screen.getByRole("region", { name: `Conversation with ${item.org}` });
    expect(
      within(conversation).getByRole("heading", {
        name: `${item.org} · ${item.role} · ${item.dates}`,
      }),
    ).toBeInTheDocument();
    for (const message of item.messages) {
      expect(within(conversation).getByText(message)).toBeInTheDocument();
    }
  });

  it("can be operated with the keyboard", async () => {
    const user = userEvent.setup();
    render(<Extracurriculars />);
    const last = extracurriculars[extracurriculars.length - 1]!;

    getThreadButton(last.org).focus();
    await user.keyboard("{Enter}");

    expect(getThreadButton(last.org)).toHaveAttribute("aria-pressed", "true");
  });
});

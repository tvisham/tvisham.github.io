import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { skills } from "../data/skills";
import { Skills } from "./Skills";

describe("Skills", () => {
  it("shows the three groups in order", () => {
    render(<Skills />);

    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["Languages", "Frameworks & libraries", "Tools"]);
  });

  it.each(skills)("lists every $title item from the data", ({ title, items }) => {
    render(<Skills />);
    const group = screen.getByRole("heading", { name: title }).parentElement!;

    expect(
      within(group)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(items);
  });
});

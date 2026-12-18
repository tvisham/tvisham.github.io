import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the tagline under the name as a paragraph", () => {
    render(<Hero />);
    const tagline = screen.getByText("Building software. Thinking quantitatively.");
    expect(tagline.tagName).toBe("P");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});

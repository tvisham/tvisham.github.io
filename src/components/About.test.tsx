import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "./About";
import styles from "./About.module.css";

describe("About", () => {
  it("renders exactly two cards with the same card styling", () => {
    const { container } = render(<About />);
    const cards = container.querySelectorAll(`.${styles.card}`);

    expect(cards).toHaveLength(2);
    expect(screen.getByRole("heading", { name: /Hi! I'm TVISHA MISHRA/ })).toBeInTheDocument();
    expect(screen.getByText("Urbana-Champaign, IL")).toBeInTheDocument();
    expect(screen.getByText("from Seattle, WA")).toBeInTheDocument();
  });

  it("shows the Illini Union photo, or a labeled placeholder until it's added", () => {
    render(<About />);

    expect(
      screen.getByRole("img", {
        name: "The Illini Union on the Main Quad at the University of Illinois",
      }),
    ).toBeInTheDocument();
  });
});

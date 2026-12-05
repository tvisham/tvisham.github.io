import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "./About";
import styles from "./About.module.css";

describe("About", () => {
  it("renders exactly two cards with the same card styling", () => {
    const { container } = render(<About />);

    expect(container.querySelectorAll(`.${styles.card}`)).toHaveLength(2);
    expect(screen.getByRole("heading", { name: /Hi! I'm TVISHA MISHRA/ })).toBeInTheDocument();
  });

  it("shows the Seattle postcard and hometown, without Urbana-Champaign", () => {
    render(<About />);

    const postcard = screen.getByRole("img", { name: "Greetings from Seattle postcard" });
    expect(postcard.tagName).toBe("IMG");
    expect(postcard.getAttribute("src")).toMatch(/seattle-postcard.*\.jpg/);
    expect(screen.getByText("from Seattle, WA")).toBeInTheDocument();
    expect(screen.queryByText(/Urbana-Champaign, IL/)).toBeNull();
  });
});

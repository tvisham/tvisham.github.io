import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "../data/profile";
import { About } from "./About";
import styles from "./About.module.css";

const follows = (a: Element, b: Element) =>
  Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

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

  it("shows the education block in the intro card and hides empty GPA and coursework", () => {
    render(<About />);
    const education = screen.getByRole("group", { name: "Education" });

    expect(within(education).getByText("University of Illinois Urbana-Champaign")).toBeVisible();
    expect(
      within(education).getByText("B.S. Computer Science · Minor in Statistics"),
    ).toBeInTheDocument();
    expect(within(education).getByText("Expected May 2029")).toBeInTheDocument();

    expect(profile.education.gpa).toBeUndefined();
    expect(profile.education.coursework).toBeUndefined();
    expect(within(education).queryByText(/GPA/)).toBeNull();
    expect(within(education).queryByText(/Coursework/)).toBeNull();

    const heading = screen.getByRole("heading", { name: /Hi! I'm TVISHA MISHRA/ });
    expect(heading.parentElement).toContainElement(education);
  });

  it("puts the postcard, sticky note and on-repeat widget once each in the right column", () => {
    render(<About />);
    const postcard = screen.getByRole("img", { name: "Greetings from Seattle postcard" });
    const music = screen.getAllByRole("complementary", { name: "On repeat" });
    const note = screen.getAllByRole("complementary", { name: "Currently" });

    expect(screen.getAllByRole("img", { name: "Greetings from Seattle postcard" })).toHaveLength(1);
    expect(music).toHaveLength(1);
    expect(note).toHaveLength(1);

    const collage = postcard.closest(`.${styles.collage}`)!;
    expect(collage).toContainElement(note[0]!);
    expect(collage).toContainElement(music[0]!);
    expect(collage).not.toContainElement(screen.getByRole("heading", { name: /TVISHA MISHRA/ }));
    expect(follows(screen.getByRole("heading", { name: /TVISHA MISHRA/ }), collage)).toBe(true);
  });

  it("keeps the about_me.txt text and the decorative pennant", () => {
    const { container } = render(<About />);
    const intro = screen.getByRole("heading", { name: /TVISHA MISHRA/ }).parentElement!;

    expect(intro).toHaveTextContent(
      "I'm a computer science student at UIUC with a minor in statistics. I like turning messy problems into working software and understanding the math behind the decisions. Lately that's meant full-stack apps, backend APIs and simulations.",
    );
    const pennant = container.querySelector(`.${styles.pennant}`)!;
    expect(pennant.getAttribute("src")).toMatch(/uiuc-pennant.*\.png/);
    expect(pennant).toHaveAttribute("alt", "");
    expect(pennant).toHaveAttribute("aria-hidden", "true");
  });
});

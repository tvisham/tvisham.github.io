import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { links } from "./data/links";

describe("hero navigation", () => {
  it("links each folder to its section id", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Sections" });

    const expected: Record<string, string> = {
      internships: "#internships",
      extracurriculars: "#extracurriculars",
      projects: "#projects",
      awards: "#awards",
    };

    for (const [label, href] of Object.entries(expected)) {
      const link = within(nav).getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
      expect(document.getElementById(href.slice(1))).toBeInTheDocument();
    }
  });

  it("opens the résumé in a new tab", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Sections" });
    const resume = within(nav).getByRole("link", { name: /resume\.pdf/ });

    expect(resume).toHaveAttribute("href", links.resume);
    expect(resume).toHaveAttribute("target", "_blank");
  });

  it("points every in-page link at an existing section", () => {
    const { container } = render(<App />);
    const anchors = container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([href="#"])');

    for (const anchor of anchors) {
      const id = anchor.getAttribute("href")!.slice(1);
      expect(document.getElementById(id), `missing #${id}`).toBeInTheDocument();
    }
  });
});

describe("section order", () => {
  it("puts Skills before Awards on the page and in the sidebar", () => {
    render(<App />);
    const skills = document.getElementById("skills")!;
    const awards = document.getElementById("awards")!;

    expect(skills.compareDocumentPosition(awards) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const sidebar = screen.getByRole("navigation", { name: "Finder sidebar" });
    const labels = within(sidebar)
      .getAllByRole("link")
      .map((link) => link.textContent);
    expect(labels.indexOf("Skills")).toBeLessThan(labels.indexOf("Awards"));
  });
});

describe("images", () => {
  it("gives every image alt text, or hides decorative ones", () => {
    const { container } = render(<App />);

    for (const image of container.querySelectorAll("img")) {
      const alt = image.getAttribute("alt");
      expect(alt, image.src).not.toBeNull();
      // Decorative images may use alt="" only when hidden from assistive tech.
      if (alt === "") expect(image).toHaveAttribute("aria-hidden", "true");
    }
    for (const placeholder of container.querySelectorAll('[role="img"]')) {
      expect(placeholder.getAttribute("aria-label")?.trim()).toBeTruthy();
    }
  });

  it("has exactly one h1", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});

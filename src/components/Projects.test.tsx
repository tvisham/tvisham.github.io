import { act, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "../data/projects";
import { Projects } from "./Projects";

const cardFor = (name: string) =>
  screen.getByRole("heading", { name }).closest<HTMLElement>("[data-show-stack], li")!;

describe("Projects", () => {
  it.each([
    {
      name: "FilingLens demo: company filings, revenue and net income charts, cited risk factors and evals",
      gif: /filinglens.*\.gif$/,
      still: /filinglens-still.*\.png$/,
    },
    {
      name: "DWTS Predictor demo: predicted winner, finale odds, judges and viewers table, season odds and backtest",
      gif: /dwts.*\.gif$/,
      still: /dwts-still.*\.png$/,
    },
  ])("shows the $gif demo with a still for reduced motion", ({ name, gif, still }) => {
    render(<Projects />);
    const image = screen.getByRole("img", { name });

    expect(image.getAttribute("src")).toMatch(gif);
    expect(image).toHaveAttribute("loading", "lazy");

    const source = image.closest("picture")!.querySelector("source")!;
    expect(source).toHaveAttribute("media", "(prefers-reduced-motion: reduce)");
    expect(source.getAttribute("srcset")).toMatch(still);
  });

  it("no longer lists GateBite or Calendar Sub-groups", () => {
    render(<Projects />);

    expect(screen.queryByRole("heading", { name: "GateBite" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "Calendar Sub-groups" })).toBeNull();
  });

  it("links the FilingLens live demo and the DWTS GitHub repo", () => {
    render(<Projects />);

    expect(screen.getByRole("link", { name: /Live demo for FilingLens/ })).toHaveAttribute(
      "href",
      "https://filinglens-jet.vercel.app/",
    );
    expect(screen.getByRole("link", { name: /GitHub for FilingLens/ })).toHaveAttribute(
      "href",
      "https://github.com/tvisham/filing-lens",
    );
    expect(screen.getByRole("link", { name: /GitHub for DWTS Predictor/ })).toHaveAttribute(
      "href",
      "https://github.com/tvisham/dwts-elimination-predictor",
    );
    for (const link of screen.getAllByRole("link")) {
      expect(link.getAttribute("href")).not.toBe("#");
    }
  });

  it.each(projects)("lists the $name results", ({ name, results }) => {
    render(<Projects />);
    const card = cardFor(name);

    for (const result of results) {
      expect(within(card).getByText(result).tagName).toBe("LI");
    }
  });

  it.each(projects)("shows the $name stack while the card has focus", ({ name, stack }) => {
    render(<Projects />);
    const overlay = screen.getByRole("group", { name: `${name} built with` });
    const card = overlay.closest("li")!.firstElementChild as HTMLElement;

    expect(card).not.toHaveAttribute("data-show-stack");

    act(() => within(card).getAllByRole("link")[0]!.focus());
    expect(card).toHaveAttribute("data-show-stack", "true");
    expect(
      within(overlay)
        .getAllByRole("listitem")
        .map((pill) => pill.textContent),
    ).toEqual(stack);

    act(() => (document.activeElement as HTMLElement).blur());
    expect(card).not.toHaveAttribute("data-show-stack");
  });
});

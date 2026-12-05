import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "./Projects";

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
});

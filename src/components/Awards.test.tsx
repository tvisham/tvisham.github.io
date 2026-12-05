import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { awards } from "../data/awards";
import { Awards } from "./Awards";
import { Internships } from "./Internships";

const stemTitle = "STEM Signing Day Honoree";
const stemUrl =
  "https://www.boeing.com/company/about-bca/washington/boeing-seahawks-and-partnership-for-learning-honor-50-students-at-stem-signing-day";
const stemPhoto = "Tvisha Mishra introduced on stage at Washington STEM Signing Day";
const janeStreetPhoto = "Tvisha at Jane Street's WiSE program in New York";

const getBannerLink = (title: string) =>
  screen.getByRole("link", { name: `${title} (opens in new tab)` });

describe("Awards", () => {
  it.each([
    {
      title: "DECA Top 20 International Finalist",
      url: "https://www.fox13seattle.com/news/teens-early-financial-literacy-debt",
    },
    {
      title: stemTitle,
      url: stemUrl,
    },
  ])("links the $title banner to its story in a new tab", ({ title, url }) => {
    render(<Awards />);
    const banner = getBannerLink(title);

    expect(banner).toHaveAttribute("href", url);
    expect(banner).toHaveAttribute("target", "_blank");
    expect(banner).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps the Soroptimist banner non-interactive", () => {
    render(<Awards />);

    expect(screen.queryByRole("link", { name: /Soroptimist/ })).toBeNull();
    expect(
      screen.getByRole("heading", { name: "Soroptimist International Scholar" }),
    ).toBeVisible();
  });

  it("shows no award photos initially", () => {
    render(<Awards />);

    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });

  it("shows the STEM Signing Day photo on hover without changing the link", async () => {
    const user = userEvent.setup();
    render(<Awards />);
    const banner = getBannerLink(stemTitle);

    await user.hover(banner);
    expect(screen.getByRole("img", { name: stemPhoto })).toHaveAttribute("loading", "lazy");
    expect(banner).toHaveAttribute("href", stemUrl);
    expect(banner).toHaveAttribute("target", "_blank");

    await user.unhover(banner);
    expect(screen.queryByRole("img", { name: stemPhoto })).toBeNull();
  });

  it("shows the STEM Signing Day photo on keyboard focus and closes it on Escape", async () => {
    const user = userEvent.setup();
    render(<Awards />);

    act(() => getBannerLink(stemTitle).focus());
    expect(screen.getByRole("img", { name: stemPhoto })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("img", { name: stemPhoto })).toBeNull();
  });

  it("toggles the photo with the touch button", async () => {
    const user = userEvent.setup();
    render(<Awards />);
    const button = screen.getByRole("button", { name: `Show photo for ${stemTitle}` });

    await user.click(button);
    expect(screen.getByRole("img", { name: stemPhoto })).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-expanded", "true");

    await user.click(button);
    expect(screen.queryByRole("img", { name: stemPhoto })).toBeNull();
  });

  it("gives banners without an image no preview or photo button", async () => {
    const user = userEvent.setup();
    render(<Awards />);

    for (const { title, images } of awards) {
      if (images?.length) continue;
      const banner = screen.getByRole("heading", { name: title }).closest("li")!;

      await user.hover(banner);
      expect(
        screen.queryByRole("button", { name: `Show photo for ${title}` }),
      ).not.toBeInTheDocument();
      expect(screen.queryAllByRole("img")).toHaveLength(0);
    }
  });

  it("closes an open internship photo when an award photo opens", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Internships />
        <Awards />
      </>,
    );
    const janeStreetCard = screen.getByRole("group", {
      name: "Jane Street internship, photo available",
    });

    act(() => janeStreetCard.focus());
    expect(screen.getByRole("img", { name: janeStreetPhoto })).toBeInTheDocument();

    // The internship card keeps focus, so only the shared one-at-a-time rule can close it.
    await user.hover(getBannerLink(stemTitle));
    expect(screen.getByRole("img", { name: stemPhoto })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: janeStreetPhoto })).toBeNull();
    expect(janeStreetCard).toHaveFocus();
  });
});

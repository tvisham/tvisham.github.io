import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { awards } from "../data/awards";
import { Awards } from "./Awards";
import { Experience } from "./Experience";

const stemTitle = "STEM Signing Day Honoree";
const stemUrl =
  "https://www.boeing.com/company/about-bca/washington/boeing-seahawks-and-partnership-for-learning-honor-50-students-at-stem-signing-day";
const stemPhoto = "Tvisha Mishra introduced on stage at Washington STEM Signing Day";
const janeStreetPhoto = "Tvisha as a WiSE Program Participant at Jane Street in New York";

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

  it("groups the scholarships into one Scholarships card", () => {
    render(<Awards />);
    const card = screen.getByRole("group", { name: "Scholarships" });

    expect(
      within(card)
        .getAllByRole("listitem")
        .map((item) => item.textContent?.replace(" (opens in new tab)", "")),
    ).toEqual([
      "InspirASIAN Scholarship",
      "Soroptimist Scholarship",
      "Otto Bear Memorial Scholarship",
    ]);

    const inspirasian = within(card).getByRole("link", { name: /InspirASIAN Scholarship/ });
    expect(inspirasian).toHaveAttribute("href", "https://inspirasian.us/scholarships");
    expect(inspirasian).toHaveAttribute("target", "_blank");
    expect(inspirasian).toHaveAttribute("rel", "noopener noreferrer");
    expect(within(card).getByRole("link", { name: /Otto Bear/ })).toHaveAttribute(
      "href",
      "https://bold.org/scholarships/otto-bear-memorial-scholarship/",
    );
    expect(within(card).queryByRole("link", { name: /Soroptimist/ })).toBeNull();
  });

  it("no longer shows the scholarships as separate award cards", () => {
    render(<Awards />);

    expect(
      screen.queryAllByRole("heading", { level: 3, name: /InspirASIAN|Soroptimist|Otto Bear/ }),
    ).toHaveLength(0);
    expect(screen.queryAllByRole("heading", { level: 3, name: "Scholarships" })).toHaveLength(1);
    expect(awards.some(({ title }) => /InspirASIAN|Soroptimist|Otto Bear/.test(title))).toBe(false);
  });

  it("uses no # hrefs", () => {
    const { container } = render(<Awards />);

    expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0);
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

  it("closes an open experience photo when an award photo opens", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Experience />
        <Awards />
      </>,
    );
    const janeStreetCard = screen.getByRole("group", {
      name: "Jane Street experience, photo available",
    });

    act(() => janeStreetCard.focus());
    expect(screen.getByRole("img", { name: janeStreetPhoto })).toBeInTheDocument();

    // The experience card keeps focus, so only the shared one-at-a-time rule can close it.
    await user.hover(getBannerLink(stemTitle));
    expect(screen.getByRole("img", { name: stemPhoto })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: janeStreetPhoto })).toBeNull();
    expect(janeStreetCard).toHaveFocus();
  });
});

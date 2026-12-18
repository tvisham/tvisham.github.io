import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { experience } from "../data/experience";
import { Experience } from "./Experience";

const janeStreetPhotos = [
  "Tvisha as a WiSE Program Participant at Jane Street in New York",
  "Tvisha with fellow WiSE Program Participants at Jane Street",
];
const getJaneStreetCard = () =>
  screen.getByRole("group", { name: "Jane Street experience, photo available" });

const expectJaneStreetPhotos = (visible: boolean) => {
  for (const alt of janeStreetPhotos) {
    const image = screen.queryByRole("img", { name: alt });
    if (visible) expect(image).toHaveAttribute("loading", "lazy");
    else expect(image).toBeNull();
  }
};

/** jsdom never loads images, so give each one its natural size and fire `load`. */
const loadPhotos = (sizes: [number, number][]) => {
  janeStreetPhotos.forEach((alt, index) => {
    const image = screen.getByRole("img", { name: alt });
    const [width, height] = sizes[index]!;
    Object.defineProperty(image, "naturalWidth", { value: width });
    Object.defineProperty(image, "naturalHeight", { value: height });
    fireEvent.load(image);
  });
};

describe("Experience", () => {
  it("shows the updated Jane Street, Boeing and Quadrant details", () => {
    render(<Experience />);

    expect(screen.getByText("WiSE Program Participant · Jul 2026 · NYC")).toBeInTheDocument();
    expect(
      screen.getByText("Software Engineer Intern · Summer 2023 · Redmond, WA"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Production-line case study: traced a bottleneck using Lean Six Sigma and data analysis and presented recommendations to leadership; assembled a 787 rib panel.",
      ),
    ).toBeInTheDocument();
  });

  it("shows no photos initially", () => {
    render(<Experience />);

    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });

  it("shows both Jane Street photos on hover and hides them on unhover", async () => {
    const user = userEvent.setup();
    render(<Experience />);

    await user.hover(getJaneStreetCard());
    expectJaneStreetPhotos(true);

    await user.unhover(getJaneStreetCard());
    expectJaneStreetPhotos(false);
  });

  it("shows both Jane Street photos on keyboard focus and hides them on Escape", async () => {
    const user = userEvent.setup();
    render(<Experience />);

    act(() => getJaneStreetCard().focus());
    expectJaneStreetPhotos(true);

    await user.keyboard("{Escape}");
    expectJaneStreetPhotos(false);
  });

  it("never pops up a photo for cards without one", async () => {
    const user = userEvent.setup();
    render(<Experience />);

    for (const { org, images } of experience) {
      if (images?.length) continue;
      const card = screen.getByRole("heading", { name: org }).parentElement!;

      expect(card).not.toHaveAttribute("tabindex");
      await user.hover(card);
      await user.click(card);
      expect(screen.queryAllByRole("img")).toHaveLength(0);
    }
  });

  it("shows the Jane Street photos side by side at the same height", async () => {
    const user = userEvent.setup();
    render(<Experience />);

    await user.hover(getJaneStreetCard());
    loadPhotos([
      [800, 1067],
      [1280, 960],
    ]);

    const [portrait, group] = janeStreetPhotos.map((alt) => screen.getByRole("img", { name: alt }));
    const panel = portrait!.parentElement!;
    expect(group!.parentElement).toBe(panel);
    expect(panel).toHaveAttribute("data-ready");

    expect(portrait!.style.height).toBe("200px");
    expect(group!.style.height).toBe("200px");
    // Widths follow each photo's own aspect ratio, so neither is cropped into the other.
    expect(parseFloat(portrait!.style.width)).toBeCloseTo((800 / 1067) * 200);
    expect(parseFloat(group!.style.width)).toBeCloseTo((1280 / 960) * 200);
  });

  it("places the preview beside the card, never above it", async () => {
    const user = userEvent.setup();
    render(<Experience />);
    const card = getJaneStreetCard();
    vi.spyOn(card, "getBoundingClientRect").mockReturnValue(new DOMRect(290, 350, 200, 230));

    await user.hover(card);
    loadPhotos([
      [800, 1067],
      [1280, 960],
    ]);

    const panel = screen.getByRole("img", { name: janeStreetPhotos[0] }).parentElement!;
    expect(parseFloat(panel.style.top)).toBeGreaterThanOrEqual(350);
    expect(parseFloat(panel.style.left)).toBeGreaterThan(290 + 200);
  });
});

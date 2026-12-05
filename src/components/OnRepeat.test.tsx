import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { currently } from "../data/currently";
import { OnRepeat } from "./OnRepeat";

describe("OnRepeat", () => {
  it("renders the song from src/data/currently.ts", () => {
    render(<OnRepeat />);
    const widget = screen.getByRole("complementary", { name: "On repeat" });

    expect(widget).toHaveTextContent("Dreams");
    expect(widget).toHaveTextContent("The Cranberries");
    expect(widget).toHaveTextContent(currently.song.title);
    expect(widget).toHaveTextContent(currently.song.artist);
    expect(
      screen.getByRole("img", { name: `Album art for ${currently.song.title}` }),
    ).toBeInTheDocument();
  });

  it("is not a link while the url in the data is empty", () => {
    expect(currently.song.url).toBe("");
    render(<OnRepeat />);

    expect(screen.queryByRole("link")).toBeNull();
  });

  it("is not a link when the url is a placeholder", () => {
    render(<OnRepeat song={{ title: "T", artist: "A", url: "#" }} />);

    expect(screen.queryByRole("link")).toBeNull();
  });

  it("links the whole card when the song has a url", () => {
    render(
      <OnRepeat song={{ title: "T", artist: "A", url: "https://open.spotify.com/track/x" }} />,
    );

    const link = screen.getByRole("link", { name: "On repeat: T by A" });
    expect(link).toHaveAttribute("href", "https://open.spotify.com/track/x");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

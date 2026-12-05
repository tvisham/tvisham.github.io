import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { currently } from "../data/currently";
import { Currently } from "./Currently";

describe("Currently", () => {
  it("renders reading, watching and listening from src/data/currently.ts", () => {
    render(<Currently />);
    const note = screen.getByRole("complementary", { name: "Currently" });
    const [reading, watching, listening] = within(note).getAllByRole("listitem");

    expect(reading).toHaveTextContent(`reading · ${currently.reading} by ${currently.readingBy}`);
    expect(reading).toHaveTextContent("Making Numbers Count by Chip Heath & Karla Starr");
    expect(watching).toHaveTextContent(`watching · ${currently.watching}`);
    expect(watching).toHaveTextContent("The Grand Budapest Hotel");
    expect(listening).toHaveTextContent(`listening · ${currently.listening}`);
    expect(listening).toHaveTextContent("Brooke and Connor Make a Podcast");
  });
});

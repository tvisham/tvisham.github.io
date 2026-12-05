import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { extracurriculars } from "../data/extracurriculars";
import { Extracurriculars } from "./Extracurriculars";

const getThreadButton = (org: string) =>
  screen.getByRole("button", { name: new RegExp(`^${org}`) });

describe("Extracurriculars", () => {
  it("selects the first organization by default", () => {
    render(<Extracurriculars />);
    const [first] = extracurriculars;

    expect(getThreadButton(first!.org)).toHaveAttribute("aria-pressed", "true");
  });

  it.each(extracurriculars)("shows the $org conversation when clicked", async (item) => {
    const user = userEvent.setup();
    render(<Extracurriculars />);

    await user.click(getThreadButton(item.org));

    for (const other of extracurriculars) {
      expect(getThreadButton(other.org)).toHaveAttribute(
        "aria-pressed",
        String(other.id === item.id),
      );
    }

    const conversation = screen.getByRole("region", { name: `Conversation with ${item.org}` });
    expect(
      within(conversation).getByRole("heading", {
        name: `${item.org} · ${item.role} · ${item.dates}`,
      }),
    ).toBeInTheDocument();
    for (const message of item.messages) {
      expect(within(conversation).getByText(message)).toBeInTheDocument();
    }
  });

  it("shows the DECA FOX 13 article link and skips links without a url", async () => {
    const user = userEvent.setup();
    render(<Extracurriculars />);

    await user.click(getThreadButton("DECA"));
    const conversation = screen.getByRole("region", { name: "Conversation with DECA" });

    const article = within(conversation).getByRole("link", {
      name: /FOX 13: WA teens push for earlier financial literacy education/,
    });
    expect(article).toHaveAttribute(
      "href",
      "https://www.fox13seattle.com/news/teens-early-financial-literacy-debt",
    );
    expect(article).toHaveAttribute("target", "_blank");
    expect(article).toHaveAttribute("rel", "noopener noreferrer");
    expect(article).toHaveTextContent("fox13seattle.com");

    expect(within(conversation).queryByRole("link", { name: /Seattle Times/ })).toBeNull();
    expect(within(conversation).queryByRole("link", { name: /video/i })).toBeNull();
    expect(within(conversation).getAllByRole("link")).toHaveLength(1);
  });

  it("shows no link bubbles for a role without links", () => {
    render(<Extracurriculars />);
    const conversation = screen.getByRole("region", { name: "Conversation with CUBE Consulting" });

    expect(within(conversation).queryAllByRole("link")).toHaveLength(0);
  });

  it.each([
    { org: "CUBE Consulting", initials: "CUBE", file: /logos\/cube.*\.png$/ },
    { org: "HackIllinois", initials: "HI", file: /logos\/hackillinois.*\.png$/ },
    { org: "FRC Team 2910", initials: "2910", file: /logos\/frc-2910.*\.png$/ },
    { org: "DECA", initials: "DECA", file: /logos\/deca.*\.png$/ },
  ])("shows the $org logo instead of the initials badge", ({ org, initials, file }) => {
    render(<Extracurriculars />);
    const row = getThreadButton(org);
    const logo = within(row).getByRole("img", { name: `${org} logo` });

    expect(logo.getAttribute("src")).toMatch(file);
    // DECA's initials are its name, so only the name may match.
    expect(within(row).queryAllByText(initials, { exact: true })).toHaveLength(
      initials === org ? 1 : 0,
    );
  });

  it("can be operated with the keyboard", async () => {
    const user = userEvent.setup();
    render(<Extracurriculars />);
    const last = extracurriculars[extracurriculars.length - 1]!;

    getThreadButton(last.org).focus();
    await user.keyboard("{Enter}");

    expect(getThreadButton(last.org)).toHaveAttribute("aria-pressed", "true");
  });
});

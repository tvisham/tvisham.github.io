import { describe, expect, it } from "vitest";
import { asset } from "./assets";

describe("asset", () => {
  it("resolves files in subfolders", () => {
    expect(asset("awards/stem-signing-day.jpg")).toMatch(/stem-signing-day.*\.jpg/);
  });

  it("returns undefined for files that haven't been added", () => {
    expect(asset("awards/does-not-exist.jpg")).toBeUndefined();
  });
});

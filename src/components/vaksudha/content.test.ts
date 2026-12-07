import { describe, expect, it } from "vitest";

import { courseLanguages, getAdjacentLanguage } from "./content";

describe("Vaksudha course language selection", () => {
  it("offers the five languages from the learning brief", () => {
    expect(courseLanguages.map((language) => language.name)).toEqual([
      "German",
      "Spanish",
      "Korean",
      "English",
      "Japanese",
    ]);
  });

  it("wraps the language arrows at both ends", () => {
    expect(getAdjacentLanguage("Japanese", 1)).toBe("German");
    expect(getAdjacentLanguage("German", -1)).toBe("Japanese");
  });
});
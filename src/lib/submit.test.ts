import { describe, expect, it } from "vitest";

import { emptySubmission, validateSubmission, type SubmissionValues } from "./submit";

const valid: SubmissionValues = {
  name: "DocLane",
  url: "https://doclane.example",
  alternativeTo: "PaperDock",
  category: "Document Control",
  pitch: "Audit-ready document control without the file-room clutter.",
};

describe("validateSubmission", () => {
  it("accepts a complete submission", () => {
    expect(validateSubmission(valid)).toEqual({});
  });

  it("reports every empty field", () => {
    const errors = validateSubmission(emptySubmission);
    expect(Object.keys(errors).sort()).toEqual(["alternativeTo", "category", "name", "pitch", "url"]);
  });

  it("rejects non-http URLs", () => {
    expect(validateSubmission({ ...valid, url: "mailto:hi@example.com" }).url).toBeDefined();
    expect(validateSubmission({ ...valid, url: "doclane.example" }).url).toBeDefined();
    expect(validateSubmission({ ...valid, url: "http://doclane.example" }).url).toBeUndefined();
  });

  it("enforces pitch length using trimmed input", () => {
    expect(validateSubmission({ ...valid, pitch: "   short   " }).pitch).toMatch(/at least 10/);
    const longPitch = "a".repeat(141);
    expect(validateSubmission({ ...valid, pitch: longPitch }).pitch).toMatch(/140 characters or fewer/);
    expect(validateSubmission({ ...valid, pitch: " ".repeat(200) + "ok" }).pitch).toMatch(/at least 10/);
  });

  it("requires a name of at least two characters", () => {
    expect(validateSubmission({ ...valid, name: " A " }).name).toBeDefined();
    expect(validateSubmission({ ...valid, name: " AB " }).name).toBeUndefined();
  });
});

import { describe, it, expect } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("lets a new, non-empty note be saved", () => {
    expect(describeNoteDraft("Generics are like parameters", "")).toEqual({
      length: 28,
      limit: MAX_NOTE_LENGTH,
      tooLong: false,
      empty: false,
      unchanged: false,
      canSave: true,
    });
  });

  it("does not let an empty or whitespace-only note be saved", () => {
    const status = describeNoteDraft("   \n ", "");
    expect(status.empty).toBe(true);
    expect(status.canSave).toBe(false);
  });

  it("does not offer Save when the draft matches the saved note", () => {
    const status = describeNoteDraft("  same note \n", "same note");
    expect(status.unchanged).toBe(true);
    expect(status.canSave).toBe(false);
  });

  it("offers Save once the saved note has been edited", () => {
    const status = describeNoteDraft("same note, edited", "same note");
    expect(status.unchanged).toBe(false);
    expect(status.canSave).toBe(true);
  });

  it("allows a note of exactly the limit", () => {
    const status = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH), "");
    expect(status.tooLong).toBe(false);
    expect(status.canSave).toBe(true);
  });

  it("blocks a note one character over the limit", () => {
    const status = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH + 1), "");
    expect(status.tooLong).toBe(true);
    expect(status.canSave).toBe(false);
  });

  it("judges the limit on the trimmed text, as the server does", () => {
    const status = describeNoteDraft(` ${"a".repeat(MAX_NOTE_LENGTH)} `, "");
    expect(status.length).toBe(MAX_NOTE_LENGTH + 2);
    expect(status.tooLong).toBe(false);
  });
});

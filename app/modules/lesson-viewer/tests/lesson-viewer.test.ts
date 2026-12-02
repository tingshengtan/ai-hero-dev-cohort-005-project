import { describe, it, expect } from "vitest";
import {
  capabilityForIntent,
  lessonRef,
  runLessonAction,
} from "../index.server";
import type { Person } from "~/modules/permissions/person.server";

const student: Person = { id: 1, role: "student", country: null };

function form(fields: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) formData.set(key, value);
  return formData;
}

describe("capabilityForIntent", () => {
  it.each([
    ["create-comment", "view"],
    ["edit-comment", "view"],
    ["delete-comment", "view"],
    ["toggle-bookmark", "view"],
    ["save-note", "view"],
    ["mark-complete", "take"],
    ["submit-quiz", "take"],
  ])("%s needs %s", (intent, capability) => {
    expect(capabilityForIntent(intent)).toBe(capability);
  });

  it("has no capability for an intent the page does not handle", () => {
    expect(capabilityForIntent("drop-tables")).toBeUndefined();
  });
});

describe("lessonRef", () => {
  it("scopes the lesson to its course slug", () => {
    expect(lessonRef({ slug: "intro", lessonId: "7" })).toEqual({
      slug: "intro",
      lessonId: "7",
    });
  });
});

describe("runLessonAction", () => {
  const ref = lessonRef({ slug: "intro", lessonId: "1" });

  it("refuses a blank note before writing anything", async () => {
    const result = await runLessonAction({
      intent: "save-note",
      formData: form({ body: "   " }),
      person: student,
      ref,
      lessonId: 1,
    });
    expect(result).toEqual({
      ok: false,
      error: "Write something before saving your note.",
    });
  });

  it("refuses a note over the length limit", async () => {
    const result = await runLessonAction({
      intent: "save-note",
      formData: form({ body: "a".repeat(2001) }),
      person: student,
      ref,
      lessonId: 1,
    });
    expect(result).toEqual({
      ok: false,
      error: "Your note is over 2,000 characters, so it was not saved.",
    });
  });

  it("throws a 400 for an intent it does not handle", async () => {
    await expect(
      runLessonAction({
        intent: "drop-tables",
        formData: form({}),
        person: student,
        ref,
        lessonId: 1,
      })
    ).rejects.toMatchObject({ init: { status: 400 } });
  });
});

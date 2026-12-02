import { z } from "zod";

export const MAX_NOTE_LENGTH = 2000;

/**
 * What a saved note body must be. The server parses with it, and the note
 * editor uses it to decide whether Save can be pressed, so the two agree.
 */
export const noteBodySchema = z
  .string()
  .trim()
  .min(1, "Write something before saving your note.")
  .max(
    MAX_NOTE_LENGTH,
    `Your note is over ${MAX_NOTE_LENGTH.toLocaleString("en")} characters, so it was not saved.`
  );

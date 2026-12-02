import { MAX_NOTE_LENGTH, noteBodySchema } from "~/lib/notes";

export type NoteDraftStatus = {
  length: number;
  limit: number;
  tooLong: boolean;
  empty: boolean;
  unchanged: boolean;
  canSave: boolean;
};

export function judgeNoteDraft(
  draft: string,
  savedBody: string
): NoteDraftStatus {
  // The server trims before it validates and stores, so judge (and count) the
  // draft the way the server will see it. The saved body is already trimmed.
  const trimmed = draft.trim();
  const tooLong = trimmed.length > MAX_NOTE_LENGTH;
  const empty = trimmed.length === 0;
  const unchanged = trimmed === savedBody;
  return {
    length: trimmed.length,
    limit: MAX_NOTE_LENGTH,
    tooLong,
    empty,
    unchanged,
    canSave: noteBodySchema.safeParse(draft).success && !unchanged,
  };
}

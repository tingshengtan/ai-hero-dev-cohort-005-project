import { judgeNoteDraft, type NoteDraftStatus } from "./lib/draft";

export type { NoteDraftStatus };

/**
 * What the lesson note editor should show for the text in its textarea:
 * the character count against the limit, and whether Save can be pressed.
 */
export function describeNoteDraft(
  draft: string,
  savedBody: string
): NoteDraftStatus {
  return judgeNoteDraft(draft, savedBody);
}

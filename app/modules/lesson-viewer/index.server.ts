import type { Capability } from "~/modules/permissions/course-permissions.server";
import { INTENT_CAPABILITY } from "./lib/queries";

export { lessonRef } from "./lib/queries";
export { loadLessonPage } from "./lib/load";
export { runLessonAction } from "./lib/act";

/**
 * The capability a lesson page action needs, or undefined for an intent the
 * page does not handle.
 */
export function capabilityForIntent(intent: string): Capability | undefined {
  return INTENT_CAPABILITY[intent];
}

/** What the lesson page loader returns: a locked view or the full lesson. */
export type LessonPageData = Awaited<
  ReturnType<typeof import("./lib/load").loadLessonPage>
>;

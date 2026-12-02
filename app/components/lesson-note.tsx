import { useState } from "react";
import { useFetcher } from "react-router";
import { Lock, NotebookPen } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import { cn, formatRelativeTime } from "~/lib/utils";
import { describeNoteDraft, type NoteDraftStatus } from "~/modules/note-draft";

/**
 * The Student's private note on a lesson. Laid out like the Questions &
 * Discussion card at the foot of the page so the two read as one set of
 * lesson tools.
 */
export function LessonNote({
  note,
}: {
  note: { body: string; updatedAt: string } | null;
}) {
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();
  const savedBody = note?.body ?? "";
  const [draft, setDraft] = useState(savedBody);
  const isSaving = fetcher.state !== "idle";
  const error = fetcher.data?.error;
  const status = describeNoteDraft(draft, savedBody);

  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <LessonNoteHeader />

        <fetcher.Form method="post" className="space-y-2">
          <input type="hidden" name="intent" value="save-note" />
          <Textarea
            name="body"
            rows={4}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Jot down what clicked, what didn't, or what to revisit..."
            aria-label="Your notes"
          />

          <div className="flex items-center gap-3">
            <Button
              type="submit"
              size="sm"
              disabled={isSaving || !status.canSave}
            >
              {isSaving ? "Saving..." : "Save note"}
            </Button>

            <NoteFootnote
              error={error}
              updatedAt={note?.updatedAt}
              status={status}
            />
          </div>
        </fetcher.Form>
      </CardContent>
    </Card>
  );
}

function LessonNoteHeader() {
  return (
    <div className="mb-4 flex items-center gap-2">
      <NotebookPen className="size-5 text-primary" />
      <h2 className="text-xl font-semibold">Your notes</h2>
      <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
        <Lock className="size-3" />
        Only you can see these
      </span>
    </div>
  );
}

function NoteFootnote({
  error,
  updatedAt,
  status,
}: {
  error: string | undefined;
  updatedAt: string | undefined;
  status: NoteDraftStatus;
}) {
  return (
    <>
      {error ? (
        <span className="text-sm text-destructive">{error}</span>
      ) : (
        updatedAt && (
          <span
            suppressHydrationWarning
            className="text-xs text-muted-foreground"
          >
            Last edited {formatRelativeTime(updatedAt)}
          </span>
        )
      )}

      <span
        className={cn(
          "ml-auto text-xs",
          status.tooLong ? "text-destructive" : "text-muted-foreground"
        )}
      >
        {status.length} / {status.limit}
      </span>
    </>
  );
}

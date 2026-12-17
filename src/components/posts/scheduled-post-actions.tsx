"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarClock, PencilLine, Send, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useMyBilling } from "@/hooks/billing.hooks";
import { useDeletePost, usePublishNow, useUpdateScheduledPost } from "@/hooks/posts.hooks";
import { getApiError, getErrorMessage } from "@/lib/api-error";
import { CAPTION_MAX, captionProblem } from "@/lib/media-prep";
import { formatScheduled, scheduleProblem } from "@/lib/schedule";
import type { Post } from "@/types/posts";

import { SchedulePicker } from "./schedule-picker";

type Editing = null | "time" | "caption";

/** What can be done with a post that is still waiting for its time. */
export function ScheduledPostActions({ post }: { post: Post }) {
    const router = useRouter();
    const { data: billing } = useMyBilling();
    const update = useUpdateScheduledPost();
    const publishNow = usePublishNow();
    const remove = useDeletePost();

    const [editing, setEditing] = useState<Editing>(null);
    const [time, setTime] = useState(() => new Date(post.scheduledFor ?? Date.now()));
    const [caption, setCaption] = useState(post.caption ?? "");
    const [confirmCancel, setConfirmCancel] = useState(false);

    const daysAhead = billing?.limits.scheduleDaysAhead ?? 0;
    const timeIssue = editing === "time" ? scheduleProblem(time, daysAhead) : null;
    const captionIssue = editing === "caption" ? captionProblem(caption) : null;
    const busy = update.isPending || publishNow.isPending || remove.isPending;

    const failure = [update, publishNow, remove].find((m) => m.isError)?.error;
    const failureCode = failure ? getApiError(failure)?.code : undefined;

    const save = () => {
        if (editing === "time" && !timeIssue) {
            update.mutate({ id: post.id, scheduledFor: time }, { onSuccess: () => setEditing(null) });
        }
        if (editing === "caption" && !captionIssue) {
            update.mutate({ id: post.id, caption }, { onSuccess: () => setEditing(null) });
        }
    };

    return (
        <div className="mt-6 flex flex-col gap-4">
            <p className="flex items-center gap-2 text-sm">
                <CalendarClock className="h-4 w-4" aria-hidden />
                Publishes <span className="font-semibold">{post.scheduledFor ? formatScheduled(post.scheduledFor) : "soon"}</span>
            </p>

            {editing === "time" && (
                <div className="flex flex-col gap-3 rounded-[12px] border border-border p-4">
                    <SchedulePicker value={time} onChange={setTime} daysAhead={daysAhead} idPrefix="reschedule" />
                    {timeIssue && <p className="text-sm text-danger">{timeIssue}</p>}
                </div>
            )}

            {editing === "caption" && (
                <div className="flex flex-col gap-2 rounded-[12px] border border-border p-4">
                    <label htmlFor="edit-caption" className="text-sm font-semibold">
                        Caption
                    </label>
                    <textarea
                        id="edit-caption"
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        rows={6}
                        className="w-full resize-y rounded-[10px] border border-input bg-card px-3 py-2.5 text-sm leading-6 outline-none focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_var(--amber-soft)]"
                    />
                    <p className="text-right text-xs text-muted-foreground tabular">
                        {caption.length.toLocaleString("en-IN")}/{CAPTION_MAX.toLocaleString("en-IN")}
                    </p>
                    {captionIssue && <p className="text-sm text-danger">{captionIssue}</p>}
                </div>
            )}

            {failure && (
                <p className="text-sm text-danger" role="alert">
                    {getErrorMessage(failure)}{" "}
                    {failureCode === "PLAN_LIMIT" && (
                        <Link href="/billing" className="font-semibold underline underline-offset-2">
                            See plans
                        </Link>
                    )}
                </p>
            )}

            <div className="flex flex-wrap gap-2">
                {editing ? (
                    <>
                        <Button onClick={save} disabled={busy || Boolean(timeIssue || captionIssue)}>
                            Save
                        </Button>
                        <Button variant="ghost" onClick={() => setEditing(null)} disabled={busy}>
                            Cancel
                        </Button>
                    </>
                ) : (
                    <>
                        <Button onClick={() => publishNow.mutate(post.id)} disabled={busy}>
                            <Send className="h-4 w-4" aria-hidden />
                            Post now
                        </Button>
                        <Button variant="secondary" onClick={() => setEditing("time")} disabled={busy}>
                            <CalendarClock className="h-4 w-4" aria-hidden />
                            Change time
                        </Button>
                        <Button variant="secondary" onClick={() => setEditing("caption")} disabled={busy}>
                            <PencilLine className="h-4 w-4" aria-hidden />
                            Edit caption
                        </Button>
                        {confirmCancel ? (
                            <Button
                                variant="danger"
                                disabled={busy}
                                onClick={() => remove.mutate(post.id, { onSuccess: () => router.push("/posts") })}
                            >
                                <Trash2 className="h-4 w-4" aria-hidden />
                                Yes, cancel this post
                            </Button>
                        ) : (
                            <Button variant="danger-ghost" disabled={busy} onClick={() => setConfirmCancel(true)}>
                                <Trash2 className="h-4 w-4" aria-hidden />
                                Cancel post
                            </Button>
                        )}
                    </>
                )}
            </div>
            <p className="text-xs text-muted-foreground">
                A cancelled post is removed from ezzzDM with its media and doesn&apos;t count toward your monthly posts.
            </p>
        </div>
    );
}

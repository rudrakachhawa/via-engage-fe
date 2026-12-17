"use client";

import { format } from "date-fns";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CalendarClock, Check, ExternalLink, Loader2, RotateCcw, Trash2, X } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { POST_TYPE_LABEL, PostStatusBadge } from "@/components/posts/post-status-badge";
import { PostThumbnail } from "@/components/posts/post-thumbnail";
import { ScheduledPostActions } from "@/components/posts/scheduled-post-actions";
import { Button, buttonVariants } from "@/components/ui/button";
import { useDeletePost, usePost, useRetryPost } from "@/hooks/posts.hooks";
import { useUserData } from "@/hooks/user.hooks";
import { getApiError, getErrorMessage } from "@/lib/api-error";
import { formatScheduled } from "@/lib/schedule";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/posts";

type StepState = "done" | "active" | "waiting" | "failed" | "todo";

/** Uploaded → (scheduled) → Instagram processing → Published. */
function steps(post: Post): { label: string; detail: string; state: StepState }[] {
    const failed = post.status === "FAILED";
    const published = post.status === "PUBLISHED";
    const waiting = post.status === "SCHEDULED";
    return [
        { label: "Uploaded to ezzzDM", detail: "Your media is on our server.", state: "done" },
        ...(post.scheduledFor
            ? [
                  {
                      label: waiting ? "Waiting for its time" : "Scheduled time reached",
                      detail: formatScheduled(post.scheduledFor),
                      state: (waiting ? "waiting" : "done") as StepState,
                  },
              ]
            : []),
        {
            label: "Instagram is processing",
            detail: post.hasVideo ? "Videos usually take 30 seconds to a few minutes." : "Photos usually take a few seconds.",
            state: published ? "done" : failed ? "failed" : post.status === "PROCESSING" ? "active" : "todo",
        },
        { label: "Published", detail: "Live on your profile.", state: published ? "done" : "todo" },
    ];
}

function StepIcon({ state }: { state: StepState }) {
    const base = "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border";
    if (state === "done") return <span className={cn(base, "border-success bg-success text-white")}><Check className="h-4 w-4" strokeWidth={3} /></span>;
    if (state === "failed") return <span className={cn(base, "border-danger bg-danger text-white")}><X className="h-4 w-4" strokeWidth={3} /></span>;
    if (state === "waiting") return <span className={cn(base, "border-ink bg-paper")}><CalendarClock className="h-4 w-4" /></span>;
    if (state === "active") return <span className={cn(base, "border-ink")}><Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" /></span>;
    return <span className={cn(base, "border-border-strong")} />;
}

export default function PostPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const { data: post, status, error } = usePost(id);
    const { data: user } = useUserData();
    const retry = useRetryPost();
    const remove = useDeletePost();

    const account = user?.instaAccounts?.find((a) => a.igUserId === post?.igUserId);
    const retryError = retry.isError ? getApiError(retry.error) : null;

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
                <Link href="/posts" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink">
                    <ArrowLeft className="h-4 w-4" aria-hidden />
                    Posts
                </Link>
                <PageHeader title={post ? `${POST_TYPE_LABEL[post.type]} post` : "Post"} />
            </div>

            {status === "pending" && <div className="h-64 animate-pulse rounded-[14px] bg-paper-sunken" aria-busy="true" aria-label="Loading post" />}
            {status === "error" && (
                <p className="rounded-[14px] border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
                    {getErrorMessage(error, "This post couldn't be loaded.")}
                </p>
            )}

            {post && (
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                    <section className="rounded-[14px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:p-6" aria-live="polite">
                        <div className="flex items-center gap-3">
                            <PostStatusBadge status={post.status} />
                            {account?.userName && <span className="text-sm text-muted-foreground">to @{account.userName}</span>}
                        </div>

                        <ol className="mt-6 flex flex-col gap-5">
                            {steps(post).map((step) => (
                                <li key={step.label} className="flex items-start gap-3">
                                    <StepIcon state={step.state} />
                                    <div>
                                        <p className={cn("text-sm font-semibold", step.state === "todo" && "text-muted-foreground")}>{step.label}</p>
                                        <p className="text-sm text-muted-foreground">{step.detail}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>

                        {post.status === "PUBLISHED" && (
                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                {post.permalink && (
                                    <a href={post.permalink} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "primary" })}>
                                        View on Instagram
                                        <ExternalLink className="h-4 w-4" aria-hidden />
                                    </a>
                                )}
                                <Link href="/posts/new" className={buttonVariants({ variant: "secondary" })}>
                                    New post
                                </Link>
                                {post.publishedAt && (
                                    <span className="text-sm text-muted-foreground">
                                        Published {format(new Date(post.publishedAt), "MMM d, yyyy, h:mm a")}
                                    </span>
                                )}
                            </div>
                        )}

                        {post.status === "FAILED" && (
                            <div className="mt-6 flex flex-col gap-3">
                                {post.error && <p className="rounded-[10px] bg-danger-soft px-3 py-2 text-sm text-danger">{post.error}</p>}
                                {retry.isError && (
                                    <p className="text-sm text-danger" role="alert">
                                        {getErrorMessage(retry.error)}{" "}
                                        {retryError?.code === "PLAN_LIMIT" && (
                                            <Link href="/billing" className="font-semibold underline underline-offset-2">See plans</Link>
                                        )}
                                        {retryError?.code === "INSTA_TOKEN_EXPIRED" && (
                                            <Link href="/ig-accounts" className="font-semibold underline underline-offset-2">Reconnect account</Link>
                                        )}
                                    </p>
                                )}
                                <div className="flex flex-wrap gap-2">
                                    <Button onClick={() => retry.mutate(post.id)} disabled={retry.isPending}>
                                        <RotateCcw className="h-4 w-4" aria-hidden />
                                        Retry
                                    </Button>
                                    <Button
                                        variant="danger-ghost"
                                        disabled={remove.isPending}
                                        onClick={() => remove.mutate(post.id, { onSuccess: () => router.push("/posts") })}
                                    >
                                        <Trash2 className="h-4 w-4" aria-hidden />
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        )}

                        {post.status === "SCHEDULED" && <ScheduledPostActions post={post} />}

                        {(post.status === "PENDING" || post.status === "PROCESSING") && (
                            <p className="mt-6 text-sm text-muted-foreground">You can leave this page: publishing carries on without it.</p>
                        )}
                    </section>

                    <aside className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
                        <PostThumbnail post={post} className="aspect-square w-full" />
                        <p className="whitespace-pre-line break-words text-sm">
                            {post.caption || <span className="italic text-muted-foreground">No caption</span>}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {POST_TYPE_LABEL[post.type]}
                            {post.type === "CAROUSEL" && ` · ${post.itemCount} items`}
                            {post.type === "REEL" && (post.shareToFeed ? " · also in feed" : " · Reels tab only")}
                            {" · created "}
                            {format(new Date(post.createdAt), "MMM d, h:mm a")}
                        </p>
                    </aside>
                </div>
            )}
        </div>
    );
}

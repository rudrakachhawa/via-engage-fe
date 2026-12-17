"use client";

import Link from "next/link";
import { addDays, format, isSameDay, startOfDay } from "date-fns";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { dayLabel, MAX_SCHEDULE_DAYS } from "@/lib/schedule";
import type { Post } from "@/types/posts";

import { PostThumbnail } from "./post-thumbnail";

/** When a post appears on the planner: its publish time, or the time it is planned for. */
function plannedAt(post: Post): Date {
    if (post.status === "PUBLISHED" && post.publishedAt) return new Date(post.publishedAt);
    return new Date(post.scheduledFor ?? post.createdAt);
}

const DOT: Record<Post["status"], string> = {
    SCHEDULED: "bg-ink",
    PENDING: "bg-accent",
    PROCESSING: "bg-accent",
    PUBLISHED: "bg-success",
    FAILED: "bg-danger",
};

interface WeekPlannerProps {
    posts: Post[];
    /** Days ahead the user's plan can schedule; days past it get no "+". */
    daysAhead: number;
}

/** Today and the next six days: what is scheduled and what went out. */
export function WeekPlanner({ posts, daysAhead }: WeekPlannerProps) {
    const today = startOfDay(new Date());
    const days = Array.from({ length: MAX_SCHEDULE_DAYS }, (_, i) => addDays(today, i));

    return (
        <section aria-labelledby="planner-title" className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
                <h2 id="planner-title" className="text-lg font-semibold">
                    Next 7 days
                </h2>
                <p className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-ink" />Scheduled</span>
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" />Published</span>
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-danger" />Failed</span>
                </p>
            </div>

            <div className="-mx-1 overflow-x-auto px-1 pb-1">
                <ol className="grid min-w-[760px] grid-cols-7 gap-2">
                    {days.map((day, i) => {
                        const dayPosts = posts
                            .filter((post) => isSameDay(plannedAt(post), day))
                            .sort((a, b) => plannedAt(a).getTime() - plannedAt(b).getTime());
                        const canPlan = i <= daysAhead;
                        return (
                            <li
                                key={day.toISOString()}
                                className={cn(
                                    "flex min-h-40 flex-col gap-2 rounded-[12px] border bg-card p-2",
                                    i === 0 ? "border-ink" : "border-border"
                                )}
                            >
                                <div className="flex items-baseline justify-between px-1">
                                    <span className="text-xs font-semibold">{dayLabel(i, day)}</span>
                                    <span className="text-[11px] text-muted-foreground">{format(day, "MMM d")}</span>
                                </div>

                                <ul className="flex flex-col gap-1.5">
                                    {dayPosts.map((post) => (
                                        <li key={post.id}>
                                            <Link
                                                href={`/posts/${post.id}`}
                                                className="flex items-center gap-2 rounded-[8px] p-1 hover:bg-paper focus-visible:outline-2 focus-visible:outline-ink"
                                                title={post.caption ?? undefined}
                                            >
                                                <PostThumbnail post={post} className="size-9 rounded-[6px]" />
                                                <span className="min-w-0">
                                                    <span className="flex items-center gap-1.5 text-xs font-semibold tabular">
                                                        <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", DOT[post.status])} aria-hidden />
                                                        {format(plannedAt(post), "h:mm a")}
                                                    </span>
                                                    <span className="block truncate text-[11px] text-muted-foreground">
                                                        {post.caption || "No caption"}
                                                    </span>
                                                </span>
                                                <span className="sr-only">, {post.status.toLowerCase()}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                {canPlan && (
                                    <Link
                                        href={`/posts/new?date=${format(day, "yyyy-MM-dd")}`}
                                        className="mt-auto flex items-center justify-center gap-1 rounded-[8px] border border-dashed border-border-strong py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-ink hover:text-ink"
                                        aria-label={`Plan a post for ${format(day, "EEEE d MMMM")}`}
                                    >
                                        <Plus className="h-3.5 w-3.5" aria-hidden />
                                        Plan
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>
            {daysAhead < MAX_SCHEDULE_DAYS - 1 && (
                <p className="text-xs text-muted-foreground">
                    Your plan schedules up to {daysAhead} day{daysAhead === 1 ? "" : "s"} ahead.{" "}
                    <Link href="/billing" className="font-semibold text-ink underline underline-offset-2">
                        Plan the full week with Pro
                    </Link>
                </p>
            )}
        </section>
    );
}

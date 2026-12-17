"use client";

import { format } from "date-fns";
import Link from "next/link";
import { ExternalLink, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useUserData } from "@/hooks/user.hooks";
import { useRetryPost } from "@/hooks/posts.hooks";
import { getErrorMessage } from "@/lib/api-error";
import { formatScheduled } from "@/lib/schedule";
import type { Post } from "@/types/posts";

import { POST_TYPE_LABEL, PostStatusBadge } from "./post-status-badge";
import { PostThumbnail } from "./post-thumbnail";

function PostRow({ post, userName }: { post: Post; userName?: string }) {
    const retry = useRetryPost();
    const when = post.publishedAt ?? post.createdAt;

    return (
        <li className="flex items-start gap-4 border-b border-border px-5 py-4 last:border-b-0">
            <Link href={`/posts/${post.id}`} className="rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                <PostThumbnail post={post} className="size-16" />
            </Link>
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/posts/${post.id}`} className="text-sm font-semibold text-ink hover:underline">
                        {POST_TYPE_LABEL[post.type]}
                        {post.type === "CAROUSEL" && ` · ${post.itemCount} items`}
                    </Link>
                    <PostStatusBadge status={post.status} />
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {post.caption || <span className="italic">No caption</span>}
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">
                    {userName ? `@${userName} · ` : ""}
                    {post.status === "SCHEDULED" && post.scheduledFor ? (
                        <span className="font-semibold text-ink">Publishes {formatScheduled(post.scheduledFor)}</span>
                    ) : (
                        format(new Date(when), "MMM d, yyyy, h:mm a")
                    )}
                </p>
                {post.status === "FAILED" && post.error && (
                    <p className="mt-2 text-sm text-danger">{post.error}</p>
                )}
                {retry.isError && <p className="mt-2 text-sm text-danger">{getErrorMessage(retry.error)}</p>}
            </div>
            <div className="flex shrink-0 items-center gap-2">
                {post.permalink && (
                    <a
                        href={post.permalink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline"
                    >
                        View <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                        <span className="sr-only">on Instagram</span>
                    </a>
                )}
                {post.status === "FAILED" && (
                    <Button size="sm" variant="secondary" disabled={retry.isPending} onClick={() => retry.mutate(post.id)}>
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                        Retry
                    </Button>
                )}
            </div>
        </li>
    );
}

export function PostList({ posts }: { posts: Post[] }) {
    const { data: user } = useUserData();
    const accountName = (igUserId: string) =>
        user?.instaAccounts?.find((account) => account.igUserId === igUserId)?.userName;

    return (
        <ul className="overflow-hidden rounded-[14px] border border-border bg-card shadow-[var(--shadow-sm)]">
            {posts.map((post) => (
                <PostRow key={post.id} post={post} userName={accountName(post.igUserId)} />
            ))}
        </ul>
    );
}

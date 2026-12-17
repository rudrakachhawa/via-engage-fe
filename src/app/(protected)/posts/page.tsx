"use client";

import Link from "next/link";
import { ImagePlus, Plus } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { PostList } from "@/components/posts/post-list";
import { WeekPlanner } from "@/components/posts/week-planner";
import { buttonVariants } from "@/components/ui/button";
import { useMyBilling } from "@/hooks/billing.hooks";
import { usePosts } from "@/hooks/posts.hooks";

export default function PostsPage() {
    const { data: posts = [], status } = usePosts();
    const { data: billing } = useMyBilling();

    return (
        <div className="flex flex-col gap-8">
            <PageHeader
                title="Posts"
                description="Publish photos, carousels and reels to Instagram now, or plan the week ahead."
                actions={
                    <Link href="/posts/new" className={buttonVariants({ variant: "primary" })}>
                        <Plus className="h-4 w-4" aria-hidden />
                        New post
                    </Link>
                }
            />

            {status === "pending" && (
                <div className="h-48 animate-pulse rounded-[14px] bg-paper-sunken" aria-busy="true" aria-label="Loading posts" />
            )}
            {status === "error" && (
                <p className="rounded-[14px] border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
                    Your posts couldn&apos;t be loaded right now. Try again in a moment.
                </p>
            )}
            {status === "success" && posts.length === 0 && (
                <div className="flex flex-col items-center gap-3 rounded-[14px] border border-dashed border-border-strong bg-card px-6 py-14 text-center">
                    <ImagePlus className="h-8 w-8 text-muted-foreground" aria-hidden />
                    <div>
                        <p className="font-semibold">No posts yet</p>
                        <p className="mt-1 max-w-[46ch] text-sm text-muted-foreground">
                            Upload a photo, a carousel or a reel and ezzzDM publishes it to your Instagram account.
                        </p>
                    </div>
                    <Link href="/posts/new" className={buttonVariants({ variant: "primary" })}>
                        Create your first post
                    </Link>
                </div>
            )}
            {status === "success" && (
                <WeekPlanner posts={posts} daysAhead={billing?.limits.scheduleDaysAhead ?? 0} />
            )}
            {posts.length > 0 && (
                <section aria-labelledby="all-posts-title" className="flex flex-col gap-3">
                    <h2 id="all-posts-title" className="text-lg font-semibold">
                        All posts
                    </h2>
                    <PostList posts={posts} />
                </section>
            )}
        </div>
    );
}

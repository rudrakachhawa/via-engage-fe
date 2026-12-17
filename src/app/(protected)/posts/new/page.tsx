"use client";

import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { PostComposer } from "@/components/posts/post-composer";

export default function NewPostPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
                <Link href="/posts" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink">
                    <ArrowLeft className="h-4 w-4" aria-hidden />
                    Posts
                </Link>
                <PageHeader title="New post" description="Choose the account, add your media and caption, then post it now or schedule it." />
            </div>
            {/* The composer reads ?date= from the week planner. */}
            <Suspense fallback={<div className="h-96 animate-pulse rounded-[14px] bg-paper-sunken" aria-busy="true" />}>
                <PostComposer />
            </Suspense>
        </div>
    );
}

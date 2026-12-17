"use client";

import Link from "next/link";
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
                <PageHeader title="New post" description="Choose the account, add your media and caption, and post it to Instagram." />
            </div>
            <PostComposer />
        </div>
    );
}

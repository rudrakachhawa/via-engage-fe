"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clapperboard, Heart, ImageIcon, MessageCircle, Send } from "lucide-react";

import { fallbackImage } from "@/lib/image-fallback";
import { cn } from "@/lib/utils";
import type { PreparedItem } from "@/lib/media-prep";
import type { PostType } from "@/types/posts";

interface PostPreviewProps {
    type: PostType;
    items: PreparedItem[];
    caption: string;
    account?: { userName?: string; avatar?: string };
}

/** Instagram shows a feed post at its first item's ratio, kept within 4:5 and 1.91:1. */
function feedAspect(items: PreparedItem[]) {
    const first = items[0];
    if (!first?.width || !first.height) return 1;
    return Math.min(1.91, Math.max(0.8, first.width / first.height));
}

function Media({ item, className }: { item: PreparedItem; className?: string }) {
    return item.kind === "VIDEO" ? (
        <video src={item.previewUrl} className={className} muted loop playsInline autoPlay aria-label="Video" />
    ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.previewUrl} alt="" className={className} />
    );
}

/** How the post will look in a follower's feed. */
export function PostPreview({ type, items, caption, account }: PostPreviewProps) {
    const [selected, setIndex] = useState(0);
    const [expanded, setExpanded] = useState(false);
    // A removed item can't stay selected: stay within the current list.
    const index = Math.min(selected, Math.max(0, items.length - 1));
    const current = items[index];

    const userName = account?.userName || "your_account";
    const isReel = type === "REEL";
    const longCaption = caption.length > 120 || caption.split("\n").length > 2;

    return (
        <div className="overflow-hidden rounded-[16px] border border-border bg-white text-[#0f1419] shadow-[var(--shadow-md)]">
            <div className="flex items-center gap-2.5 px-3 py-2.5">
                <span className="h-8 w-8 overflow-hidden rounded-full border border-border bg-paper-sunken">
                    {account?.avatar && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={account.avatar} alt="" onError={fallbackImage()} className="h-full w-full object-cover" />
                    )}
                </span>
                <span className="text-[13px] font-semibold">{userName}</span>
                {isReel && <Clapperboard className="ml-auto h-4 w-4" aria-label="Reel" />}
            </div>

            <div
                className="relative w-full bg-[#efefef]"
                style={{ aspectRatio: isReel ? "9 / 16" : String(feedAspect(items)) }}
            >
                {current ? (
                    <Media item={current} className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-[#737373]">
                        {isReel ? <Clapperboard className="h-8 w-8" aria-hidden /> : <ImageIcon className="h-8 w-8" aria-hidden />}
                        Your {isReel ? "video" : "photo"} shows here
                    </div>
                )}

                {type === "CAROUSEL" && items.length > 1 && (
                    <>
                        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
                            {index + 1}/{items.length}
                        </span>
                        {index > 0 && (
                            <button
                                type="button"
                                onClick={() => setIndex(index - 1)}
                                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1 shadow"
                                aria-label="Previous item"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                        )}
                        {index < items.length - 1 && (
                            <button
                                type="button"
                                onClick={() => setIndex(index + 1)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1 shadow"
                                aria-label="Next item"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        )}
                    </>
                )}
            </div>

            <div className="flex items-center gap-4 px-3 pb-1 pt-3" aria-hidden>
                <Heart className="h-5 w-5" />
                <MessageCircle className="h-5 w-5" />
                <Send className="h-5 w-5" />
                {type === "CAROUSEL" && items.length > 1 && (
                    <span className="mx-auto flex gap-1">
                        {items.map((item, i) => (
                            <span key={item.id} className={cn("h-1.5 w-1.5 rounded-full", i === index ? "bg-[#0095f6]" : "bg-[#c7c7c7]")} />
                        ))}
                    </span>
                )}
            </div>

            <div className="px-3 pb-3 pt-1 text-[13px] leading-[18px]">
                {caption ? (
                    <p className={cn("whitespace-pre-line break-words", !expanded && "line-clamp-2")}>
                        <span className="font-semibold">{userName}</span> {caption}
                    </p>
                ) : (
                    <p className="text-[#737373]">No caption</p>
                )}
                {caption && longCaption && !expanded && (
                    <button type="button" onClick={() => setExpanded(true)} className="text-[#737373]">
                        more
                    </button>
                )}
            </div>
        </div>
    );
}

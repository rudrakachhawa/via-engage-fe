"use client";

import { useEffect, useId } from "react";
import { X } from "lucide-react";

import { useAutomationBuilder } from "@/hooks/use-automation-builder";
import { useUserMedia } from "@/hooks/use-media-picker";

import { MediaGrid } from "./media-grid";

interface MediaPickerModalProps {
    open: boolean;

    onClose: () => void;

    type: "FEED" | "STORY";

}

export function MediaPickerModal({
    open,
    onClose,
    type,
}: MediaPickerModalProps) {
    const titleId = useId();
    const { state, updateBuilder } =
        useAutomationBuilder();
    const {
        data,
        status,
    } = useUserMedia(
        type,
        state.igUserId || ""
    );

    useEffect(() => {
        if (!open) return;
        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape") onClose();
        }
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [open, onClose]);

    if (!open) return null;

    const noun = type === "FEED" ? "post or reel" : "story";

    return (
        <div
            className="animate-fade fixed inset-0 z-[100] flex items-end justify-center bg-ink/55 sm:items-center sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="animate-rise flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[20px] border border-border bg-background shadow-[var(--shadow-lg)] sm:h-[82vh] sm:rounded-[20px]"
            >
                <div className="flex items-center justify-between gap-4 border-b border-border bg-card px-5 py-4 md:px-6">
                    <div>
                        <h2 id={titleId} className="text-lg font-semibold tracking-[-0.01em]">
                            Choose a {noun}
                        </h2>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                            {state.instaAccount?.userName
                                ? `From @${state.instaAccount.userName}.`
                                : "From the selected Instagram account."}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        autoFocus
                        className="flex h-10 w-10 items-center justify-center rounded-[10px] transition-colors hover:bg-paper-sunken"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5 md:p-6">
                    {!state.igUserId ? (
                        <EmptyMessage
                            title="Pick an Instagram account first"
                            body={`Choose the account in step 1, then come back to pick a ${noun}.`}
                        />
                    ) : status === "pending" ? (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" aria-busy="true" aria-label="Loading media">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <div key={i} className="aspect-square animate-pulse rounded-[12px] bg-paper-sunken" />
                            ))}
                        </div>
                    ) : !data?.length ? (
                        <EmptyMessage
                            title={type === "FEED" ? "No posts or reels yet" : "No active stories"}
                            body={
                                type === "FEED"
                                    ? "Publish a post or reel on Instagram and it will show up here."
                                    : "Only stories posted in the last 24 hours appear here."
                            }
                        />
                    ) : (
                        <MediaGrid
                            type={type}
                            media={data}
                            onSelect={(data) => {
                                onClose();
                                updateBuilder(data)
                            }}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

function EmptyMessage({ title, body }: { title: string; body: string }) {
    return (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="text-base font-semibold">{title}</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{body}</p>
        </div>
    );
}

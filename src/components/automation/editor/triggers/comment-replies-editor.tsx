"use client";

import {
    Plus,
    X,
} from "lucide-react";

import { fieldClassName } from "@/components/ui/input";
import { useAutomationBuilder } from "@/hooks/use-automation-builder";
import { cn } from "@/lib/utils";

const MAX_REPLIES = 5;

export function CommentRepliesEditor() {
    const {
        state,
        updateBuilder,
    } = useAutomationBuilder();

    const replies =
        state.commentReplies || [];

    function updateReply(
        index: number,
        value: string
    ) {
        const updated = [
            ...replies,
        ];

        updated[index] = value;

        updateBuilder({
            commentReplies:
                updated,
        });
    }

    function addReply() {
        if (
            replies.length >=
            MAX_REPLIES
        )
            return;

        updateBuilder({
            commentReplies: [
                ...replies,
                "",
            ],
        });
    }

    function removeReply(
        index: number
    ) {
        updateBuilder({
            commentReplies:
                replies.filter(
                    (_, i) =>
                        i !== index
                ),
        });
    }

    return (
        <div>
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="text-sm font-medium">Public replies to the comment</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                        One is picked at random each time, so replies don&apos;t look copy-pasted.
                    </p>
                </div>

                <p className="tabular shrink-0 text-xs font-semibold text-muted-foreground">
                    {replies.length} of {MAX_REPLIES}
                </p>
            </div>

            <ul className="mt-3 flex flex-col gap-2">
                {replies.map(
                    (
                        reply,
                        index
                    ) => (
                        <li key={index} className="flex items-center gap-2">
                            <input
                                value={reply}
                                aria-label={`Public reply ${index + 1}`}
                                onChange={(e) =>
                                    updateReply(
                                        index,
                                        e.target.value
                                    )
                                }
                                placeholder="Type a reply…"
                                className={cn(fieldClassName, "h-10 flex-1")}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    removeReply(
                                        index
                                    )
                                }
                                aria-label={`Remove reply ${index + 1}`}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-muted-foreground transition-colors hover:bg-danger-soft hover:text-danger"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </li>
                    )
                )}
            </ul>

            {replies.length <
                MAX_REPLIES && (
                    <button
                        type="button"
                        onClick={addReply}
                        className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-[10px] px-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-paper hover:text-ink"
                    >
                        <Plus className="h-4 w-4" aria-hidden />
                        Add a reply
                    </button>
                )}
        </div>
    );
}

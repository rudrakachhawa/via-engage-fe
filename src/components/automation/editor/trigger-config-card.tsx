"use client";

import {
    AtSign,
    MessageCircle,
    Send,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useAutomationBuilder } from "@/hooks/use-automation-builder";

import { useStepIssues } from "@/context/editor-validation-context";

import { EditorCard } from "./editor-card";
import { CommentsTriggerConfig } from "./triggers/comments-trigger-config";
import { DmTriggerConfig } from "./triggers/dm-trigger-config";
import { StoryTriggerConfig } from "./triggers/story-trigger-config";

const triggerTabs = [
    {
        type: "COMMENT" as const,
        label: "Comment on a post",
        hint: "Someone comments a keyword",
        icon: MessageCircle,
    },

    {
        type: "DM" as const,
        label: "Direct message",
        hint: "Someone DMs you a keyword",
        icon: Send,
    },

    {
        type: "STORY_REPLY" as const,
        label: "Story reply",
        hint: "Someone replies to a story",
        icon: AtSign,
    },
];

export function TriggerConfigCard() {
    const {
        state,
        updateBuilder,
    } = useAutomationBuilder();

    const issues = useStepIssues(2);

    return (
        <EditorCard
            step={2}
            issues={issues}
            title="When this happens"
            description="Choose what starts the automation and the words to watch for."
        >
            <div className="flex flex-col gap-6">
                <div role="radiogroup" aria-label="Trigger" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {triggerTabs.map((tab) => {
                        const Icon = tab.icon;

                        const isActive =
                            state.triggerType ===
                            tab.type;

                        return (
                            <button
                                key={tab.type}
                                type="button"
                                role="radio"
                                aria-checked={isActive}
                                onClick={() =>
                                    updateBuilder({
                                        triggerType:
                                            tab.type,

                                        targetContentId:
                                            null,

                                        targetContentType:
                                            null,

                                        targetContentUrl:
                                            null,

                                        targetThumbnailUrl:
                                            null,
                                        keywords: []
                                    })
                                }
                                className={cn(
                                    "flex items-start gap-3 rounded-[12px] border p-3 text-left transition-[border-color,background-color,box-shadow] duration-150",
                                    isActive
                                        ? "border-ink bg-ink text-white"
                                        : "border-border hover:border-border-strong hover:bg-paper"
                                )}
                            >
                                <Icon
                                    aria-hidden
                                    className={cn("mt-0.5 h-[18px] w-[18px] shrink-0", isActive ? "text-accent" : "text-muted-foreground")}
                                />
                                <span>
                                    <span className="block text-sm font-semibold">{tab.label}</span>
                                    <span className={cn("mt-0.5 block text-xs", isActive ? "text-rail-text" : "text-muted-foreground")}>
                                        {tab.hint}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                {!state.triggerType && (
                    <p className="rounded-[10px] bg-paper px-4 py-3 text-sm text-muted-foreground">
                        Pick a trigger above to set its keywords.
                    </p>
                )}

                {state.triggerType ===
                    "COMMENT" && (
                        <CommentsTriggerConfig />
                    )}

                {state.triggerType === "DM" && (
                    <DmTriggerConfig />
                )}

                {state.triggerType ===
                    "STORY_REPLY" && (
                        <StoryTriggerConfig />
                    )}
            </div>
        </EditorCard>
    );
}

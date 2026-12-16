"use client"
import {
    AtSign,
    MessageCircle,
    Send,
} from "lucide-react";

type TriggerType =
    | "COMMENT"
    | "DM"
    | "STORY_REPLY";

interface TriggerBadgeProps {
    triggerType: TriggerType;
}

export const triggerMap = {
    COMMENT: {
        label: "Comment",
        icon: MessageCircle,
    },

    DM: {
        label: "DM",
        icon: Send,
    },

    STORY_REPLY: {
        label: "Story reply",
        icon: AtSign,
    },
};

export function TriggerBadge({
    triggerType,
}: TriggerBadgeProps) {
    const config =
        triggerMap[triggerType];

    if (!config) return null;

    const Icon = config.icon;

    return (
        <span className="inline-flex items-center gap-2 text-sm text-ink-soft">
            <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
            {config.label}
        </span>
    );
}

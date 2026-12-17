import { AlertCircle, CalendarClock, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PostStatus, PostType } from "@/types/posts";

export const POST_TYPE_LABEL: Record<PostType, string> = {
    IMAGE: "Image",
    CAROUSEL: "Carousel",
    REEL: "Reel",
};

const STATUS: Record<PostStatus, { label: string; className: string; icon: typeof Clock; spin?: boolean }> = {
    SCHEDULED: { label: "Scheduled", className: "border-ink/20 bg-paper text-ink", icon: CalendarClock },
    PENDING: { label: "Queued", className: "border-border bg-paper-sunken text-muted-foreground", icon: Clock },
    PROCESSING: { label: "Publishing", className: "border-accent/30 bg-accent-soft text-accent-ink", icon: Loader2, spin: true },
    PUBLISHED: { label: "Published", className: "border-success/25 bg-success-soft text-success", icon: CheckCircle2 },
    FAILED: { label: "Failed", className: "border-danger/25 bg-danger-soft text-danger", icon: AlertCircle },
};

export function PostStatusBadge({ status }: { status: PostStatus }) {
    const { label, className, icon: Icon, spin } = STATUS[status];
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                className
            )}
        >
            <Icon className={cn("h-3.5 w-3.5", spin && "animate-spin motion-reduce:animate-none")} aria-hidden />
            {label}
        </span>
    );
}

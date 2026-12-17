import { cn } from "@/lib/utils";
import { formatLimit } from "@/lib/plans";
import type { Usage } from "@/types/billing";

/** This month's Instagram posts against the plan's limit. */
export function PostsMeter({ usage, className }: { usage: Usage; className?: string }) {
    const { used, limit } = usage.posts;
    const ratio = limit ? used / limit : 0;
    const tone = ratio >= 1 ? "bg-danger" : ratio >= 0.8 ? "bg-accent" : "bg-ink";

    return (
        <div className={className}>
            <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm text-muted-foreground">Instagram posts this month</p>
                <p className="tabular text-sm">
                    <span className="text-lg font-semibold text-ink">{used.toLocaleString("en-IN")}</span>
                    <span className="text-muted-foreground"> / {formatLimit(limit)}</span>
                </p>
            </div>
            {limit !== null && (
                <div
                    className="mt-2 h-2.5 overflow-hidden rounded-full bg-paper-sunken"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={limit}
                    aria-valuenow={used}
                    aria-label="Posts used this month"
                >
                    <div className={cn("h-full rounded-full transition-[width] duration-500", tone)} style={{ width: `${Math.min(ratio * 100, 100)}%` }} />
                </div>
            )}
            {usage.scheduled && usage.scheduled.daysAhead > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                    {usage.scheduled.used.toLocaleString("en-IN")}
                    {usage.scheduled.limit !== null && ` of ${usage.scheduled.limit}`} scheduled post
                    {usage.scheduled.used === 1 && usage.scheduled.limit === null ? "" : "s"} waiting. Your plan schedules up to{" "}
                    {usage.scheduled.daysAhead} days ahead.
                </p>
            )}
        </div>
    );
}

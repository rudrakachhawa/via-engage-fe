import { cn } from "@/lib/utils";
import { formatLimit } from "@/lib/plans";
import type { Usage } from "@/types/billing";

/** This month's completed runs against the plan's limit. */
export function UsageMeter({ usage, className }: { usage: Usage; className?: string }) {
    const { runs, limit } = usage;
    const ratio = limit ? runs / limit : 0;
    const percent = limit ? Math.min(ratio * 100, 100) : 0;
    const tone = ratio >= 1 ? "bg-danger" : ratio >= 0.8 ? "bg-accent" : "bg-ink";

    return (
        <div className={className}>
            <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm text-muted-foreground">Automation runs this month</p>
                <p className="tabular text-sm">
                    <span className="text-lg font-semibold text-ink">{runs.toLocaleString("en-IN")}</span>
                    <span className="text-muted-foreground"> / {formatLimit(limit)}</span>
                </p>
            </div>
            {limit !== null && (
                <div
                    className="mt-2 h-2.5 overflow-hidden rounded-full bg-paper-sunken"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={limit}
                    aria-valuenow={runs}
                    aria-label="Runs used this month"
                >
                    <div className={cn("h-full rounded-full transition-[width] duration-500", tone)} style={{ width: `${percent}%` }} />
                </div>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
                A run is one comment, DM or story reply your automation answered in full. Resets on{" "}
                {new Date(usage.periodEnd).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}.
            </p>
        </div>
    );
}

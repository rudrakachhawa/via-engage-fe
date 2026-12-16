"use client";

import Link from "next/link";
import { AlertTriangle, Clock } from "lucide-react";

import { useMyBilling } from "@/hooks/billing.hooks";
import { PLAN_LABEL, formatDate } from "@/lib/plans";
import { cn } from "@/lib/utils";

const DAY_MS = 24 * 60 * 60 * 1000;

function endsWithinAWeek(periodEnd: string | null) {
    return Boolean(periodEnd) && new Date(periodEnd as string).getTime() - Date.now() < 7 * DAY_MS;
}

/**
 * Shown across the app when runs are nearly or fully used up, or when a
 * plan from a coupon ends within a week.
 */
export function UsageBanner() {
    const { data } = useMyBilling();
    if (!data) return null;

    const { usage, plan, periodEnd, source } = data;
    const ratio = usage.limit ? usage.runs / usage.limit : 0;
    const stopped = usage.hardCap !== null && usage.runs >= usage.hardCap;
    const endsSoon = plan !== "FREE" && endsWithinAWeek(periodEnd);

    let tone: "danger" | "warn" | null = null;
    let text = "";
    if (stopped || usage.blockedRuns > 0) {
        tone = "danger";
        text = `Your ${PLAN_LABEL[plan]} plan's runs for this month are used up, so automations aren't replying.${
            usage.blockedRuns > 0 ? ` ${usage.blockedRuns.toLocaleString("en-IN")} replies were missed.` : ""
        }`;
    } else if (ratio >= 1) {
        tone = "danger";
        text = `You've used all ${usage.limit?.toLocaleString("en-IN")} runs this month. Automations keep replying a little longer, then stop.`;
    } else if (ratio >= 0.8) {
        tone = "warn";
        text = `You've used ${Math.floor(ratio * 100)}% of this month's runs.`;
    } else if (endsSoon) {
        tone = "warn";
        text = `Your ${PLAN_LABEL[plan]} plan${source === "COUPON" ? " from a coupon" : ""} ends on ${formatDate(periodEnd)}.`;
    }
    if (!tone) return null;

    const Icon = tone === "danger" ? AlertTriangle : Clock;
    return (
        <div
            role="status"
            className={cn(
                "flex flex-wrap items-center gap-x-3 gap-y-1 border-b px-4 py-2.5 text-sm md:px-8",
                tone === "danger" ? "border-danger/30 bg-danger-soft text-danger" : "border-accent bg-accent-soft text-ink"
            )}
        >
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            <span className="font-medium">{text}</span>
            <Link href="/billing" className="font-semibold underline underline-offset-2">
                {plan === "GROWTH" ? "See plan" : "Upgrade"}
            </Link>
        </div>
    );
}

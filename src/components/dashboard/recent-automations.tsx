"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AutomationStatusBadge } from "@/components/automation/automation-status-badge";
import { KeywordChip } from "@/components/automation/keyword-chip";
import { TriggerBadge } from "@/components/automation/trigger-badge";
import { useAutomations } from "@/hooks/automation.hooks";

type AutomationSummary = {
    id?: string;
    name?: string;
    triggerType?: "COMMENT" | "DM" | "STORY_REPLY";
    keywords?: string[];
    isActive?: boolean;
    updatedAt?: string;
    createdAt?: string;
};

export function RecentAutomations() {
    const { data, status } = useAutomations();
    const automations: AutomationSummary[] = Array.isArray(data) ? data : [];

    const recent = [...automations]
        .sort((a, b) =>
            (Date.parse(b.updatedAt || b.createdAt || "") || 0) -
            (Date.parse(a.updatedAt || a.createdAt || "") || 0)
        )
        .slice(0, 5);

    return (
        <section className="rounded-[16px] border border-border bg-card shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 md:px-6">
                <h2 className="text-base font-semibold">Recent automations</h2>
                {automations.length > 0 && (
                    <Link
                        href="/automations"
                        className="inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-ink hover:underline"
                    >
                        View all
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                )}
            </div>

            {status === "pending" ? (
                <ul aria-busy="true" aria-label="Loading automations">
                    {[0, 1, 2].map((i) => (
                        <li key={i} className="flex items-center gap-4 border-b border-border px-5 py-4 last:border-b-0 md:px-6">
                            <span className="h-4 w-40 animate-pulse rounded bg-paper-sunken" />
                            <span className="ml-auto h-5 w-16 animate-pulse rounded-full bg-paper-sunken" />
                        </li>
                    ))}
                </ul>
            ) : recent.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm leading-6 text-muted-foreground md:px-6">
                    Your automations will show up here, with what they watch for and whether they&apos;re live.
                </p>
            ) : (
                <ul>
                    {recent.map((automation, index) => (
                        <li key={automation.id ?? index} className="border-b border-border last:border-b-0">
                            <Link
                                href={automation.id ? `/automations/${automation.id}` : "/automations"}
                                className="flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-paper sm:flex-row sm:items-center sm:gap-4 md:px-6"
                            >
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-semibold">
                                        {automation.name || "Untitled automation"}
                                    </span>
                                    <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                                        {automation.triggerType && <TriggerBadge triggerType={automation.triggerType} />}
                                        {(automation.keywords ?? []).slice(0, 3).map((k) => (
                                            <KeywordChip key={k}>{k}</KeywordChip>
                                        ))}
                                        {(automation.keywords?.length ?? 0) > 3 && (
                                            <span className="text-xs text-muted-foreground">
                                                +{(automation.keywords?.length ?? 0) - 3} more
                                            </span>
                                        )}
                                    </span>
                                </span>
                                <span className="self-start sm:self-center">
                                    <AutomationStatusBadge isActive={Boolean(automation.isActive)} />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

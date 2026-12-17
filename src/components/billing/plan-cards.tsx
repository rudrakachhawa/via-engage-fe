"use client";

import Link from "next/link";
import { Check, Minus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { usePlans } from "@/hooks/billing.hooks";
import { PLAN_LABEL, formatLimit } from "@/lib/plans";
import { cn } from "@/lib/utils";
import type { PlanLimits, PlanTier } from "@/types/billing";

const ORDER: PlanTier[] = ["FREE", "PRO", "GROWTH"];

function features(limits: PlanLimits): { label: string; included: boolean }[] {
    return [
        { label: `${formatLimit(limits.runsPerMonth)} automation runs a month`, included: true },
        { label: "Comment, DM and story reply triggers", included: true },
        // Missing while the backend is older than this frontend.
        ...(limits.postsPerMonth === undefined
            ? []
            : [
                  {
                      label:
                          limits.postsPerMonth === null
                              ? "Unlimited Instagram posts"
                              : `${formatLimit(limits.postsPerMonth)} Instagram posts a month`,
                      included: true,
                  },
              ]),
        ...(limits.scheduleDaysAhead === undefined
            ? []
            : [
                  {
                      label:
                          limits.scheduleDaysAhead > 0
                              ? `Schedule ${limits.scheduleDaysAhead} days ahead, ${
                                    limits.scheduledPostsMax == null ? "unlimited" : limits.scheduledPostsMax
                                } waiting`
                              : "Scheduled posts",
                      included: limits.scheduleDaysAhead > 0,
                  },
              ]),
        {
            label: `${formatLimit(limits.igAccounts)} Instagram account${limits.igAccounts === 1 ? "" : "s"}`,
            included: true,
        },
        {
            label: limits.activeAutomations === null ? "Unlimited live automations" : `${limits.activeAutomations} live automations`,
            included: true,
        },
        { label: "Ask them to follow first", included: limits.convertToFollower },
        { label: "No “Sent via ezzzDM” line", included: !limits.branding },
    ];
}

export function PlanCards({ current }: { current: PlanTier }) {
    const { data } = usePlans();
    if (!data) return null;

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {ORDER.map((tier) => {
                const limits = data.plans[tier];
                const isCurrent = tier === current;
                return (
                    <div
                        key={tier}
                        className={cn(
                            "flex flex-col rounded-[16px] border bg-card p-5 shadow-[var(--shadow-sm)]",
                            tier === "PRO" ? "border-ink" : "border-border"
                        )}
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-semibold">{PLAN_LABEL[tier]}</h3>
                            {isCurrent && (
                                <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">Current</span>
                            )}
                        </div>
                        <p className="mt-2">
                            <span className="font-display text-3xl font-bold tracking-[-0.03em]">₹{limits.priceInr}</span>
                            <span className="text-sm text-muted-foreground"> / month</span>
                        </p>
                        <ul className="mt-4 flex flex-1 flex-col gap-2 text-sm">
                            {features(limits).map((f) => (
                                <li key={f.label} className={cn("flex items-start gap-2", !f.included && "text-muted-foreground")}>
                                    {f.included ? (
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                                    ) : (
                                        <Minus className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                                    )}
                                    <span>
                                        {!f.included && <span className="sr-only">Not included: </span>}
                                        {f.label}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        {!isCurrent && tier !== "FREE" && (
                            <Link href="/contact-us" className={cn(buttonVariants({ variant: tier === "PRO" ? "primary" : "secondary" }), "mt-5 w-full")}>
                                Get {PLAN_LABEL[tier]}
                            </Link>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

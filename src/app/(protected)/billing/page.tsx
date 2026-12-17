"use client";

import { PageHeader } from "@/components/layout/page-header";
import { PlanCards } from "@/components/billing/plan-cards";
import { RedeemCouponForm } from "@/components/billing/redeem-coupon-form";
import { UsageMeter } from "@/components/billing/usage-meter";
import { PostsMeter } from "@/components/billing/posts-meter";
import { useMyBilling } from "@/hooks/billing.hooks";
import { PLAN_LABEL, formatDate } from "@/lib/plans";

const SOURCE_LABEL = { COUPON: "from a coupon", MANUAL: "granted by ezzzDM", RAZORPAY: "" } as const;

export default function BillingPage() {
    const { data, status } = useMyBilling();

    return (
        <div className="flex flex-col gap-8">
            <PageHeader title="Plan & billing" description="Your plan, this month's automation runs and posts, and coupon codes." />

            {status === "pending" && (
                <div className="h-40 animate-pulse rounded-[16px] bg-paper-sunken" aria-busy="true" aria-label="Loading plan" />
            )}
            {status === "error" && (
                <p className="rounded-[16px] border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
                    Your plan couldn&apos;t be loaded right now. Try again in a moment.
                </p>
            )}

            {data && (
                <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                    <div className="rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:p-6">
                        <p className="text-sm text-muted-foreground">Current plan</p>
                        <p className="mt-1 font-display text-2xl font-bold tracking-[-0.02em]">{PLAN_LABEL[data.plan]}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {data.plan === "FREE"
                                ? "Free forever. Upgrade any time for more runs and the follow-gate."
                                : `${data.source ? SOURCE_LABEL[data.source] : ""}${
                                      data.periodEnd ? `${data.source ? ", " : ""}until ${formatDate(data.periodEnd)}` : ", no end date"
                                  }`}
                        </p>
                        <UsageMeter usage={data.usage} className="mt-6" />
                        {data.usage.posts && <PostsMeter usage={data.usage} className="mt-5" />}
                        {data.usage.blockedRuns > 0 && (
                            <p className="mt-3 rounded-[10px] bg-danger-soft px-3 py-2 text-sm text-danger">
                                {data.usage.blockedRuns.toLocaleString("en-IN")} replies weren&apos;t sent this month because the limit was reached.
                            </p>
                        )}
                    </div>
                    <div className="rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:p-6">
                        <RedeemCouponForm />
                        <p className="mt-2 text-xs leading-5 text-muted-foreground">
                            A coupon gives you a plan free for a set number of months. On the same plan, the months are added to the end of your current plan.
                        </p>
                    </div>
                </section>
            )}

            {data && (
                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-semibold">Plans</h2>
                    <PlanCards current={data.plan} />
                    <p className="text-xs text-muted-foreground">
                        Online payment is coming soon. To upgrade now, contact us and we&apos;ll set up your plan.
                    </p>
                </section>
            )}
        </div>
    );
}

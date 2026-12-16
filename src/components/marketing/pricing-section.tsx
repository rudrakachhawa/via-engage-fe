"use client";

import { useRouter } from "next/navigation";
import { Check, Minus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PLAN_LABEL, PUBLIC_PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";

import { useAuthCta } from "./use-auth-cta";

const faqs = [
    {
        q: "What counts as a run?",
        a: "One comment, DM or story reply that your automation answered in full. The public reply, the DM and the follow-up after someone taps a button all count as that one run. Replies that fail aren't counted.",
    },
    {
        q: "What happens if I use up my runs?",
        a: "We warn you at 80% and 100%. Automations keep replying for a short buffer past the limit, then pause until next month or until you upgrade. Nothing is lost from your account.",
    },
    {
        q: "I have a coupon code.",
        a: "Sign in and open Plan & billing to redeem it. A coupon gives you a plan free for a set number of months.",
    },
];

/**
 * The three plans, with a sign-in or upgrade button on each. Used on the
 * landing page and on /pricing. `as` sets the heading level of the section title.
 */
export function PricingSection({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
    const router = useRouter();
    const { isAuthenticated, go } = useAuthCta();

    const choose = (tier: string) => {
        if (tier === "FREE") return go();
        router.push(isAuthenticated ? "/billing" : "/login");
    };

    return (
        <section id="pricing" className="scroll-mt-20 py-20 md:py-28">
            <Heading className="max-w-[20ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">
                Simple pricing. Start free.
            </Heading>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-7 text-muted-foreground">
                Every plan has every trigger. Pay for more runs, more accounts and the follow check when your
                posts start pulling in comments.
            </p>

            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
                {PUBLIC_PLANS.map((plan) => {
                    const featured = plan.tier === "PRO";
                    return (
                        <li
                            key={plan.tier}
                            className={cn(
                                "flex flex-col rounded-[20px] border p-6 md:p-7",
                                featured ? "border-rail bg-rail text-white" : "border-border bg-card shadow-[var(--shadow-sm)]"
                            )}
                        >
                            <h3 className="text-lg font-semibold">{PLAN_LABEL[plan.tier]}</h3>
                            <p className={cn("mt-1 text-[15px] leading-6", featured ? "text-rail-text" : "text-muted-foreground")}>
                                {plan.tagline}
                            </p>
                            <p className="mt-6 flex items-baseline gap-1.5">
                                <span className="font-display text-5xl font-bold tracking-[-0.04em]">₹{plan.priceInr}</span>
                                <span className={cn("text-sm", featured ? "text-rail-text" : "text-muted-foreground")}>/ month</span>
                            </p>

                            <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-[15px]">
                                {plan.features.map((f) => (
                                    <li
                                        key={f.label}
                                        className={cn(
                                            "flex items-start gap-2.5",
                                            !f.included && (featured ? "text-rail-text/70" : "text-muted-foreground")
                                        )}
                                    >
                                        {f.included ? (
                                            <Check className={cn("mt-0.5 h-4 w-4 shrink-0", featured ? "text-accent" : "text-success")} aria-hidden />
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

                            <Button
                                variant={featured ? "accent" : plan.tier === "FREE" ? "primary" : "secondary"}
                                size="lg"
                                className="mt-8 w-full"
                                onClick={() => choose(plan.tier)}
                            >
                                {plan.tier === "FREE"
                                    ? isAuthenticated
                                        ? "Go to dashboard"
                                        : "Start free"
                                    : `Get ${PLAN_LABEL[plan.tier]}`}
                            </Button>
                        </li>
                    );
                })}
            </ul>

            <p className="mt-5 text-sm text-muted-foreground">Prices in Indian rupees. No card needed for the Free plan.</p>

            <dl className="mt-14 grid gap-x-10 border-t border-border md:grid-cols-3">
                {faqs.map((item) => (
                    <div key={item.q} className="border-b border-border py-6">
                        <dt className="text-base font-semibold">{item.q}</dt>
                        <dd className="mt-1.5 text-[15px] leading-6 text-muted-foreground">{item.a}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

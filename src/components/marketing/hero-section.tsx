"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { GoogleIcon } from "@/components/icons/google-icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { useAuthCta } from "./use-auth-cta";

/* Sample conversation for the demo. Names and handles are illustrative. */
const DEMO = {
    creator: "maya.makes",
    follower: "arjun_k",
    keyword: "LINK",
    comment: "link please! 🙏",
    publicReply: "Sent! Check your DMs 📩",
    dm: "Hey Arjun! Here's the link you asked for 👇",
    button: "Open link",
};

const STEPS = ["They comment", "ezzzDM replies", "The DM lands"] as const;

export function HeroSection() {
    const { isAuthenticated, go } = useAuthCta();
    const step = useDemoStep();

    return (
        <section className="relative overflow-hidden bg-rail text-white">
            <div className="container-app pb-20 pt-14 md:pb-28 md:pt-20">
                <div className="max-w-[880px]">
                    <h1 className="font-display text-[2.75rem] font-bold leading-[1.02] tracking-[-0.035em] text-balance sm:text-6xl md:text-[5rem]">
                        They comment <span className="owl-mark">{DEMO.keyword}</span>.
                        <br />
                        The DM is already there.
                    </h1>

                    <p className="mt-6 max-w-[58ch] text-lg leading-8 text-rail-text">
                        ezzzDM automates your Instagram engagement: auto DMs, comment replies,
                        DM replies, lead generation and automatic posting. Every message goes
                        through a queue that stays inside Meta&apos;s limits, so your account stays safe.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Button variant="accent" size="lg" onClick={go}>
                            {!isAuthenticated && <GoogleIcon />}
                            {isAuthenticated ? "Go to dashboard" : "Continue with Google"}
                        </Button>
                        <a
                            href="#how-it-works"
                            className="inline-flex h-12 items-center gap-2 rounded-[10px] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-rail-raised"
                        >
                            See how it works
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </a>
                    </div>
                </div>

                {/* The mechanism, played out */}
                <div
                    className="relative mt-16 md:mt-20"
                    aria-label="Example: a follower comments a keyword, ezzzDM replies to the comment and sends a DM"
                    role="img"
                >
                    <div
                        aria-hidden
                        className="absolute left-6 right-6 top-[18px] hidden h-px bg-white/15 md:block"
                    >
                        <div
                            className="h-px bg-accent transition-[width] duration-700 ease-[var(--ease-out)]"
                            style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
                        />
                    </div>

                    <ol className="relative grid gap-5 md:grid-cols-3 md:gap-6">
                        {STEPS.map((label, index) => (
                            <li key={label} className="flex flex-col gap-4" aria-hidden>
                                <div className="flex items-center gap-3">
                                    <span
                                        className={cn(
                                            "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300",
                                            step >= index
                                                ? "border-accent bg-accent text-ink"
                                                : "border-white/25 bg-rail text-rail-text"
                                        )}
                                    >
                                        {index + 1}
                                    </span>
                                    <span
                                        className={cn(
                                            "bg-rail pr-3 text-sm font-semibold transition-colors duration-300",
                                            step >= index ? "text-white" : "text-rail-text"
                                        )}
                                    >
                                        {label}
                                    </span>
                                </div>

                                <div
                                    className={cn(
                                        "rounded-[16px] md:min-h-[188px] bg-white p-4 text-ink shadow-[var(--shadow-lg)] transition-[opacity,transform] duration-500 ease-[var(--ease-out)]",
                                        step >= index ? "opacity-100" : "translate-y-2 opacity-35"
                                    )}
                                >
                                    {index === 0 && <CommentPanel />}
                                    {index === 1 && <ReplyPanel />}
                                    {index === 2 && <DmPanel />}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

function useDemoStep() {
    const [step, setStep] = useState(2);

    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) return;

        let current = -1;
        const timer = window.setInterval(() => {
            current = (current + 1) % (STEPS.length + 2);
            setStep(Math.min(current, STEPS.length - 1));
        }, 1400);

        return () => window.clearInterval(timer);
    }, []);

    return step;
}

function Avatar({ letter, tone }: { letter: string; tone: "ink" | "amber" }) {
    return (
        <span
            className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                tone === "ink" ? "bg-ink text-white" : "bg-accent text-ink"
            )}
        >
            {letter}
        </span>
    );
}

function CommentPanel() {
    return (
        <div className="flex flex-col gap-3">
            <p className="text-xs font-medium text-muted-foreground">Comment on your reel</p>
            <div className="flex gap-2.5">
                <Avatar letter="A" tone="amber" />
                <div className="text-sm leading-5">
                    <span className="font-semibold">{DEMO.follower}</span>{" "}
                    <span className="owl-mark font-semibold">link</span> please! 🙏
                    <p className="mt-1 text-xs text-muted-foreground">now · Reply</p>
                </div>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                Watching for
                {["link", "send", "info"].map((word) => (
                    <span key={word} className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] font-medium text-accent-ink">
                        {word}
                    </span>
                ))}
            </div>
        </div>
    );
}

function ReplyPanel() {
    return (
        <div className="flex flex-col gap-3">
            <p className="text-xs font-medium text-muted-foreground">Public reply, posted for you</p>
            <div className="flex gap-2.5">
                <Avatar letter="A" tone="amber" />
                <div className="text-sm leading-5">
                    <span className="font-semibold">{DEMO.follower}</span> {DEMO.comment}
                </div>
            </div>
            <div className="ml-7 flex gap-2.5">
                <Avatar letter="M" tone="ink" />
                <div className="text-sm leading-5">
                    <span className="font-semibold">{DEMO.creator}</span> {DEMO.publicReply}
                </div>
            </div>
        </div>
    );
}

function DmPanel() {
    return (
        <div className="flex flex-col gap-3">
            <p className="text-xs font-medium text-muted-foreground">Direct message to @{DEMO.follower}</p>
            <div className="flex items-end gap-2">
                <Avatar letter="M" tone="ink" />
                <div className="max-w-[240px] rounded-[16px] rounded-bl-[4px] bg-paper-sunken px-3.5 py-2.5 text-sm leading-5">
                    {DEMO.dm}
                    <span className="mt-2.5 flex h-8 items-center justify-center rounded-lg border border-border bg-white text-xs font-semibold">
                        {DEMO.button}
                    </span>
                </div>
            </div>
        </div>
    );
}

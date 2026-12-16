"use client";

import { ArrowRight, Check, Heart, MessageCircle, Play, Send } from "lucide-react";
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
    starter: "Hey Arjun! Thanks for the comment 🙌 Tap below and I'll send you the list.",
    starterButton: "Send me the list",
    dm: "Here's the link you asked for 👇",
    button: "Open link",
};

const STEPS = ["They comment", "ezzzDM replies", "The DM lands"] as const;

/*
 * The demo plays as a sequence of beats; each column of the stage lights up
 * as its beats arrive. With reduced motion it shows the last beat, complete.
 */
const BEAT = {
    comment: 0,
    matched: 1,
    publicReply: 2,
    typing: 3,
    starter: 4,
    tapped: 5,
    link: 6,
} as const;
const LAST_BEAT = BEAT.link;
/** Which step label is lit at each beat. */
const stepForBeat = (beat: number) => (beat >= BEAT.typing ? 2 : beat >= BEAT.matched ? 1 : 0);

const ENGINE_LOG = [
    { beat: BEAT.matched, text: <>Keyword matched: <span className="font-mono text-accent">link</span></> },
    { beat: BEAT.publicReply, text: <>Public reply posted</> },
    { beat: BEAT.starter, text: <>DM sent within Meta&apos;s limits</> },
    { beat: BEAT.link, text: <>Link delivered on tap</> },
];

export function HeroSection() {
    const { isAuthenticated, go } = useAuthCta();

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
                        ezzzDM automates your Instagram engagement: auto DMs, comment replies
                        and DM replies, with lead generation and scheduled posting coming soon. Every message goes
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
                <DemoStage />
            </div>
        </section>
    );
}

const BEAT_MS = 1150;
/** Beats the finished conversation stays on screen before the demo replays. */
const HOLD_BEATS = 4;

function prefersReducedMotion() {
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useDemoBeat() {
    // Starts at the first beat so nothing un-ticks on load; reduced motion
    // jumps straight to the finished conversation.
    // (The landing page renders in the browser only, behind the store's
    // PersistGate, so reading matchMedia here can't mismatch a server render.)
    const [beat, setBeat] = useState<number>(() => (prefersReducedMotion() ? LAST_BEAT : 0));
    const [cycle, setCycle] = useState(0);

    useEffect(() => {
        if (prefersReducedMotion()) return;

        // The beat comes from the time since the demo started, not a running
        // counter, so it can't drift or stop short of the last beat.
        const start = performance.now();
        const loop = LAST_BEAT + 1 + HOLD_BEATS;
        const tick = () => {
            const elapsed = Math.floor((performance.now() - start) / BEAT_MS);
            setCycle(Math.floor(elapsed / loop));
            setBeat(Math.min(elapsed % loop, LAST_BEAT));
        };
        tick();
        const timer = window.setInterval(tick, BEAT_MS / 4);
        return () => window.clearInterval(timer);
    }, []);

    return { beat, cycle };
}

function DemoStage() {
    const { beat, cycle } = useDemoBeat();
    const step = stepForBeat(beat);

    return (
        <div
            className="relative mt-16 md:mt-20"
            aria-label="Example: a follower comments LINK on a reel, ezzzDM replies to the comment publicly and sends them a DM with the link"
            role="img"
        >
            {/* Step labels with a progress rule, one per column */}
            <div aria-hidden className="relative hidden lg:block">
                <div className="absolute left-0 right-0 top-[18px] h-px bg-white/15">
                    <div
                        className="h-px bg-accent transition-[width] duration-700 ease-[var(--ease-out)]"
                        style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
                    />
                </div>
                <ol className="relative grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)] gap-8">
                    {STEPS.map((label, index) => (
                        <li key={label} className={cn("flex", index === 1 && "justify-center", index === 2 && "justify-end")}>
                            <span className="flex items-center gap-3 bg-rail px-3 first:pl-0">
                                <span
                                    className={cn(
                                        "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300",
                                        step >= index ? "border-accent bg-accent text-ink" : "border-white/25 bg-rail text-rail-text"
                                    )}
                                >
                                    {index + 1}
                                </span>
                                <span
                                    className={cn(
                                        "text-sm font-semibold transition-colors duration-300",
                                        step >= index ? "text-white" : "text-rail-text"
                                    )}
                                >
                                    {label}
                                </span>
                            </span>
                        </li>
                    ))}
                </ol>
            </div>

            <div
                aria-hidden
                className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)]"
            >
                <div className="mx-auto flex w-full max-w-[320px] flex-col gap-4 lg:mx-0 lg:justify-self-start">
                    <MobileStepLabel index={0} lit={step >= 0} />
                    <Phone>
                        <ReelScreen beat={beat} cycle={cycle} />
                    </Phone>
                </div>
                <div className="flex flex-col gap-4">
                    <MobileStepLabel index={1} lit={step >= 1} />
                    <EngineColumn beat={beat} />
                </div>
                <div className="mx-auto flex w-full max-w-[320px] flex-col gap-4 lg:mx-0 lg:justify-self-end">
                    <MobileStepLabel index={2} lit={step >= 2} />
                    <Phone>
                        <DmScreen beat={beat} cycle={cycle} />
                    </Phone>
                </div>
            </div>
        </div>
    );
}

/** Below lg the shared progress rule is hidden, so each column carries its own label. */
function MobileStepLabel({ index, lit }: { index: number; lit: boolean }) {
    return (
        <span className="mx-auto flex w-full max-w-[320px] items-center gap-3 lg:hidden">
            <span
                className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300",
                    lit ? "border-accent bg-accent text-ink" : "border-white/25 text-rail-text"
                )}
            >
                {index + 1}
            </span>
            <span className={cn("text-sm font-semibold", lit ? "text-white" : "text-rail-text")}>{STEPS[index]}</span>
        </span>
    );
}

/** The same ink-bezel phone as the editor's live preview, at hero size. */
function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div
            className={cn(
                "mx-auto flex h-[500px] w-full max-w-[320px] flex-col overflow-hidden rounded-[34px] border-[7px] bg-white sm:h-[540px] text-black shadow-[0_32px_64px_-20px_rgba(0,0,0,0.6)]",
                className
            )}
            // Inline so no class merge can drop it: the bezel is the darkest ink, a step below the rail.
            style={{ borderColor: "#05081a" }}
        >
            {children}
        </div>
    );
}

function Avatar({ letter, tone, size = "sm" }: { letter: string; tone: "ink" | "amber" | "muted"; size?: "sm" | "md" }) {
    return (
        <span
            className={cn(
                "flex shrink-0 items-center justify-center rounded-full font-bold",
                size === "md" ? "h-9 w-9 text-sm" : "h-7 w-7 text-[11px]",
                tone === "ink" && "bg-ink text-white",
                tone === "amber" && "bg-accent text-ink",
                tone === "muted" && "bg-neutral-200 text-neutral-500"
            )}
        >
            {letter}
        </span>
    );
}

/** Left phone: the creator's reel with the comments sheet open. */
function ReelScreen({ beat, cycle }: { beat: number; cycle: number }) {
    return (
        <>
            {/* A text-on-colour reel, the kind creators post with a "comment LINK" call to action */}
            <div className="relative flex h-[190px] shrink-0 flex-col justify-between bg-accent px-5 pb-4 pt-5 text-ink">
                <div className="flex items-center gap-2">
                    <Avatar letter="M" tone="ink" />
                    <span className="text-[13px] font-semibold">{DEMO.creator}</span>
                    <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-full bg-ink/10">
                        <Play className="h-3.5 w-3.5 fill-ink" />
                    </span>
                </div>
                <p className="font-display text-[26px] font-bold leading-[1.02] tracking-[-0.03em]">
                    My ₹5k desk setup,
                    <br />
                    every item.
                </p>
                <span className="w-fit rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-white">
                    Comment {DEMO.keyword} for the list
                </span>
            </div>

            <div className="flex min-h-0 flex-1 flex-col rounded-t-[18px] bg-white shadow-[0_-8px_20px_-12px_rgba(0,0,0,0.35)]">
                <span className="mx-auto mt-2 h-1 w-9 rounded-full bg-neutral-300" />
                <p className="border-b border-neutral-200 py-2 text-center text-[13px] font-semibold">Comments</p>

                <ul className="flex flex-col gap-3.5 px-4 pt-3.5 text-[13px] leading-[18px]">
                    <IgComment avatar={<Avatar letter="R" tone="muted" />} user="riya.designs" time="2m">
                        where is the lamp from??
                    </IgComment>

                    {beat >= BEAT.comment && (
                        <li key={`c${cycle}`} className="animate-rise">
                            <IgCommentBody
                                avatar={<Avatar letter="A" tone="amber" />}
                                user={DEMO.follower}
                                time="now"
                            >
                                <span
                                    className={cn(
                                        "rounded-[3px] transition-colors duration-300",
                                        beat >= BEAT.matched ? "bg-accent px-0.5 font-semibold text-ink" : ""
                                    )}
                                >
                                    link
                                </span>{" "}
                                please! 🙏
                            </IgCommentBody>

                            {beat >= BEAT.publicReply && (
                                <div className="animate-rise mt-3 pl-9">
                                    <IgCommentBody avatar={<Avatar letter="M" tone="ink" />} user={DEMO.creator} time="now">
                                        <span className="font-semibold text-[#00376b]">@{DEMO.follower}</span> {DEMO.publicReply}
                                    </IgCommentBody>
                                </div>
                            )}
                        </li>
                    )}
                </ul>
            </div>
        </>
    );
}

function IgComment(props: { avatar: React.ReactNode; user: string; time: string; children: React.ReactNode }) {
    return (
        <li>
            <IgCommentBody {...props} />
        </li>
    );
}

function IgCommentBody({ avatar, user, time, children }: { avatar: React.ReactNode; user: string; time: string; children: React.ReactNode }) {
    return (
        <div className="flex gap-2.5">
            {avatar}
            <div className="min-w-0 flex-1">
                <p>
                    <span className="font-semibold">{user}</span> <span className="text-neutral-500">{time}</span>
                </p>
                <p>{children}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-neutral-500">Reply</p>
            </div>
            <Heart className="mt-1 h-3.5 w-3.5 shrink-0 text-neutral-400" />
        </div>
    );
}

/** Middle column: what ezzzDM does between the two screens, ticking off live. */
function EngineColumn({ beat }: { beat: number }) {
    return (
        <div className="mx-auto flex w-full max-w-[320px] flex-col items-center gap-6 lg:max-w-[260px]">
            <span
                className={cn(
                    "relative flex h-20 w-20 items-center justify-center rounded-full bg-rail-raised ring-1 ring-white/10 transition-shadow duration-500",
                    beat >= BEAT.matched && beat < BEAT.link && "shadow-[0_0_0_10px_rgba(255,176,32,0.12)]"
                )}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/owl-light.png" alt="" width={44} height={44} className="animate-blink" />
            </span>

            <ul className="flex w-full flex-col gap-2.5">
                {ENGINE_LOG.map((line) => {
                    const done = beat >= line.beat;
                    return (
                        <li
                            key={line.beat}
                            className={cn(
                                "flex items-center gap-3 rounded-[12px] border px-3.5 py-2.5 text-sm transition-[border-color,background-color,color] duration-300",
                                done ? "border-white/15 bg-rail-raised text-white" : "border-white/10 bg-transparent text-rail-text/60"
                            )}
                        >
                            <span
                                className={cn(
                                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                                    done ? "bg-accent text-ink" : "border border-white/20"
                                )}
                            >
                                {done && <Check className="h-3 w-3" strokeWidth={3} />}
                            </span>
                            <span>{line.text}</span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

/** Right phone: the follower's DM thread with the creator. */
function DmScreen({ beat, cycle }: { beat: number; cycle: number }) {
    return (
        <>
            <div className="flex shrink-0 items-center gap-2.5 border-b border-neutral-200 px-4 pb-3 pt-4">
                <Avatar letter="M" tone="ink" size="md" />
                <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold">{DEMO.creator}</p>
                    <p className="text-[11px] text-neutral-500">Instagram</p>
                </div>
                <MessageCircle className="h-5 w-5 text-neutral-700" />
            </div>

            <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 px-3.5 pb-3">
                <p className="text-center text-[11px] text-neutral-400">Today</p>

                {beat >= BEAT.typing && beat < BEAT.starter && <TypingBubble key={`t${cycle}`} />}

                {beat >= BEAT.starter && (
                    <IncomingDm key={`s${cycle}`}>
                        {DEMO.starter}
                        <DmButton>{DEMO.starterButton}</DmButton>
                    </IncomingDm>
                )}

                {beat >= BEAT.tapped && (
                    <div key={`r${cycle}`} className="animate-rise flex justify-end">
                        <span className="rounded-[18px] rounded-br-[4px] bg-[#3797f0] px-3.5 py-2.5 text-[13px] leading-5 text-white">
                            {DEMO.starterButton}
                        </span>
                    </div>
                )}

                {beat >= BEAT.link && (
                    <IncomingDm key={`l${cycle}`}>
                        {DEMO.dm}
                        <DmButton>{DEMO.button}</DmButton>
                    </IncomingDm>
                )}
            </div>

            <div className="mx-3 mb-3 flex shrink-0 items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-[13px] text-neutral-400">
                Message…
                <Send className="ml-auto h-4 w-4" />
            </div>
        </>
    );
}

function IncomingDm({ children }: { children: React.ReactNode }) {
    return (
        <div className="animate-rise flex items-end gap-2">
            <Avatar letter="M" tone="ink" />
            <div className="max-w-[230px] rounded-[18px] rounded-bl-[4px] bg-neutral-100 px-3.5 py-2.5 text-[13px] leading-5">
                {children}
            </div>
        </div>
    );
}

function DmButton({ children }: { children: React.ReactNode }) {
    return (
        <span className="mt-2.5 flex h-9 items-center justify-center rounded-[10px] bg-white text-[13px] font-semibold">
            {children}
        </span>
    );
}

function TypingBubble() {
    return (
        <div className="animate-fade flex items-end gap-2">
            <Avatar letter="M" tone="ink" />
            <span className="flex gap-1 rounded-[18px] bg-neutral-100 px-3.5 py-3">
                {[0, 1, 2].map((i) => (
                    <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-neutral-500"
                        style={{ animation: `owl-dots 1s ${i * 0.15}s infinite` }}
                    />
                ))}
            </span>
        </div>
    );
}

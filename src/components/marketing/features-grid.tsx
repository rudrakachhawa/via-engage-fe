import { AtSign, CalendarClock, Gauge, KeyRound, ListOrdered, MessageCircle, MessagesSquare, Plug, Reply, Send, ShieldCheck, UserPlus, Smartphone, Target } from "lucide-react";

const capabilities: { icon: typeof Send; title: string; body: string; soon?: boolean }[] = [
    {
        icon: Send,
        title: "Auto DMs",
        body: "Send a DM the moment someone comments, messages or replies to your story with a keyword.",
    },
    {
        icon: Reply,
        title: "Comment replies",
        body: "Reply publicly to every matching comment, rotating between your replies so they feel natural.",
    },
    {
        icon: MessagesSquare,
        title: "DM replies",
        body: "Answer common questions in your inbox automatically, with link buttons people can tap.",
    },
    {
        icon: Target,
        title: "Lead generation",
        soon: true,
        body: "Turn comments into conversations and followers into leads, with an optional follow check first.",
    },
    {
        icon: CalendarClock,
        title: "Scheduled posting",
        soon: true,
        body: "Schedule your Instagram posts ahead of time instead of publishing every post by hand.",
    },
    {
        icon: Plug,
        title: "MCP connector",
        soon: true,
        body: "Connect ezzzDM to Claude and other AI assistants and post to Instagram straight from a chat.",
    },
];

const triggers = [
    {
        icon: MessageCircle,
        name: "Comments",
        when: "Someone comments a keyword on a post or reel you pick.",
        then: "ezzzDM replies to the comment publicly, rotating up to five replies, then sends the DM.",
        example: "link",
    },
    {
        icon: Send,
        name: "Direct messages",
        when: "Someone sends you a DM containing a keyword.",
        then: "They get your reply straight away, with up to three link buttons.",
        example: "price",
    },
    {
        icon: AtSign,
        name: "Story replies",
        when: "Someone replies to one of your active stories with a keyword.",
        then: "Your DM answers the reply, so the conversation picks up where the story left off.",
        example: "info",
    },
];

export function FeaturesGrid() {
    return (
        <>
            <section id="features" className="scroll-mt-20 py-20 md:py-28">
                <h2 className="max-w-[20ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">
                    More than auto DMs. Your whole Instagram engagement, automated.
                </h2>
                <p className="mt-5 max-w-[60ch] text-[17px] leading-7 text-muted-foreground">
                    ezzzDM runs the repetitive parts of growing an account, so you can spend your
                    time making things people want to comment on.
                </p>

                <ul className="mt-12 grid gap-x-10 border-t border-border md:grid-cols-2 lg:grid-cols-3">
                    {capabilities.map((item) => {
                        const Icon = item.icon;
                        return (
                            <li key={item.title} className="flex gap-4 border-b border-border py-6">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-ink text-accent">
                                    <Icon className="h-5 w-5" aria-hidden />
                                </span>
                                <div>
                                    <h3 className="flex flex-wrap items-center gap-2 text-base font-semibold">
                                        {item.title}
                                        {item.soon && (
                                            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-ink">
                                                Coming soon
                                            </span>
                                        )}
                                    </h3>
                                    <p className="mt-1 text-[15px] leading-6 text-muted-foreground">{item.body}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section id="how-it-works" className="scroll-mt-20 pb-20 md:pb-28">
                <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
                    <div>
                        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">
                            Set it up once.
                            <br />
                            Every keyword gets answered.
                        </h2>
                        <p className="mt-5 max-w-[46ch] text-[17px] leading-7 text-muted-foreground">
                            Connect your Instagram professional account, then build an
                            automation in three choices. The preview shows exactly what your
                            follower will see before you switch it on.
                        </p>
                    </div>

                    <ol className="flex flex-col">
                        {[
                            ["Pick the account", "Choose which connected Instagram account the automation runs on."],
                            ["Choose the trigger", "A comment on a post, a DM, or a story reply, plus the words to watch for."],
                            ["Write what they receive", "A welcome message, an optional follow check, and your DM with link buttons."],
                        ].map(([title, body], index) => (
                            <li
                                key={title}
                                className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-border py-6 last:border-b"
                            >
                                <span className="font-display text-3xl font-bold leading-none text-ink/25">
                                    {index + 1}
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold tracking-[-0.01em]">{title}</h3>
                                    <p className="mt-1.5 text-[15px] leading-6 text-muted-foreground">{body}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section id="triggers" className="scroll-mt-20 pb-20 md:pb-28">
                <h2 className="font-display text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                    Three ways in
                </h2>

                <div className="mt-8 overflow-hidden rounded-[16px] border border-border bg-card">
                    <div className="hidden grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)_minmax(0,2fr)] gap-6 border-b border-border bg-paper-sunken px-6 py-3 text-xs font-semibold text-muted-foreground md:grid">
                        <span>Trigger</span>
                        <span>When</span>
                        <span>Then</span>
                    </div>

                    {triggers.map((trigger) => {
                        const Icon = trigger.icon;
                        return (
                            <div
                                key={trigger.name}
                                className="grid gap-3 border-b border-border px-6 py-6 last:border-b-0 md:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)_minmax(0,2fr)] md:gap-6"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-ink text-accent">
                                        <Icon className="h-5 w-5" aria-hidden />
                                    </span>
                                    <span className="text-base font-semibold">{trigger.name}</span>
                                </div>
                                <p className="text-[15px] leading-6 text-ink-soft">
                                    {trigger.when}{" "}
                                    <span className="whitespace-nowrap text-muted-foreground">
                                        e.g. <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[13px] text-accent-ink">{trigger.example}</span>
                                    </span>
                                </p>
                                <p className="text-[15px] leading-6 text-muted-foreground">{trigger.then}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Extra
                        icon={UserPlus}
                        title="Follow before you send"
                        body="Optionally ask people to follow you first. They tap “I'm following” and the DM goes out."
                    />
                    <Extra
                        icon={Smartphone}
                        title="See it before it's live"
                        body="A live phone preview updates as you type, with {first_name} and {username} filled in."
                    />
                </div>
            </section>

            <section id="safety" className="scroll-mt-20 pb-20 md:pb-28">
                <div className="overflow-hidden rounded-[20px] bg-rail text-white">
                    <div className="grid gap-10 p-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:p-12">
                        <div>
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-accent text-ink">
                                <ShieldCheck className="h-6 w-6" aria-hidden />
                            </span>
                            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance">
                                Safe for your account, by design.
                            </h2>
                            <p className="mt-4 max-w-[44ch] text-[17px] leading-7 text-rail-text">
                                Blasting DMs is how accounts get blocked. ezzzDM never does that:
                                every reply waits its turn and goes out at a pace Meta allows.
                            </p>
                        </div>

                        <ul className="flex flex-col">
                            {[
                                {
                                    icon: ListOrdered,
                                    title: "Every message is queued",
                                    body: "Comment replies and DMs go into a queue and are sent one by one, never in a burst.",
                                },
                                {
                                    icon: Gauge,
                                    title: "Sent within Meta's limits",
                                    body: "The queue tracks how much each account has sent and holds messages back before Meta's rate limits are reached, so your account isn't flagged or blocked.",
                                },
                                {
                                    icon: KeyRound,
                                    title: "Official Instagram API only",
                                    body: "You connect through Instagram's own login. No passwords stored, no scraping, and you can remove access at any time.",
                                },
                            ].map((item) => {
                                const Icon = item.icon;
                                return (
                                    <li key={item.title} className="flex gap-4 border-t border-white/10 py-5 first:border-t-0 first:pt-0 last:pb-0">
                                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                                        <div>
                                            <h3 className="font-semibold">{item.title}</h3>
                                            <p className="mt-1 text-[15px] leading-6 text-rail-text">{item.body}</p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}

function Extra({
    icon: Icon,
    title,
    body,
}: {
    icon: typeof UserPlus;
    title: string;
    body: string;
}) {
    return (
        <div className="flex gap-4">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
            <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-[15px] leading-6 text-muted-foreground">{body}</p>
            </div>
        </div>
    );
}

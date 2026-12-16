"use client";

import { PageHeader } from "@/components/layout/page-header";

const Guides = [
    {
        title: "How to Add an Instagram Account",
        description:
            "Learn how to securely connect your Instagram profile to our platform and set it up for seamless automation.",
        category: "Getting Started",
        youtubeId: "xeXV1KoX034",
    },
    {
        title: "Setting Up Story Reply Automation",
        description:
            "Discover how to automatically send replies when users interact with your Instagram Stories.",
        category: "Automation",
        youtubeId: "xeXV1KoX034",
    },
    {
        title: "Automated DM Replies Using Keywords",
        description:
            "Find out how to respond instantly to incoming Instagram DMs by setting up keyword-based automation.",
        category: "Automation",
        youtubeId: "xeXV1KoX034",
    },
    {
        title: "Automate Public Comment Replies and DM Follow-Ups",
        description:
            "Learn how to reply to comments on your posts and follow up with automatic DMs to increase engagement.",
        category: "Automation",
        youtubeId: "xeXV1KoX034",
    },
];

function TutorialCard({
    title,
    description,
    youtubeId,
}: {
    title: string;
    description: string;
    youtubeId: string;
}) {
    return (
        <article className="overflow-hidden rounded-[16px] border border-border bg-card shadow-[var(--shadow-sm)]">
            <div className="aspect-video overflow-hidden bg-ink">
                <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    title={title}
                />
            </div>

            <div className="p-5">
                <h3 className="text-base font-semibold leading-snug">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
        </article>
    );
}

export default function GuidesPage() {
    const gettingStarted =
        Guides.filter(
            t =>
                t.category ===
                "Getting Started"
        );

    const automationGuides =
        Guides.filter(
            t =>
                t.category ===
                "Automation"
        );

    return (
        <div className="flex flex-col gap-10">
            <PageHeader
                title="Guides"
                description="Short videos on connecting your Instagram account and setting up each kind of automation."
            />

            <section className="flex flex-col gap-4" aria-labelledby="guides-start">
                <h2 id="guides-start" className="text-lg font-semibold">Getting started</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {gettingStarted.map(tutorial => (
                        <TutorialCard key={tutorial.title} {...tutorial} />
                    ))}
                </div>
            </section>

            <section className="flex flex-col gap-4" aria-labelledby="guides-automation">
                <h2 id="guides-automation" className="text-lg font-semibold">Automations</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {automationGuides.map(tutorial => (
                        <TutorialCard key={tutorial.title} {...tutorial} />
                    ))}
                </div>
            </section>
        </div>
    );
}

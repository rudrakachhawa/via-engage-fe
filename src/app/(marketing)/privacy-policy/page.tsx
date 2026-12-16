import {
    Bolt,
    CheckCircle2,
    Info,
    Mail,
} from "lucide-react";

import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-background">
            <header className="bg-rail">
                <div className="container-app flex h-16 items-center justify-between">
                    <Logo tone="light" size={30} />
                    <Link href="/" className="text-sm font-medium text-rail-text hover:text-white">
                        Back to home
                    </Link>
                </div>
            </header>

            <main className="container-app py-12 md:py-16">
                <div className="mx-auto w-full max-w-3xl">
                    <section className="mb-10">
                        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] md:text-5xl">
                            Privacy policy
                        </h1>

                        <p className="mt-3 text-sm font-medium text-muted-foreground">
                            Last updated: May 22, 2026
                        </p>
                    </section>

                    <div className="mb-12 space-y-12 rounded-[16px] border border-border bg-card p-6 shadow-[var(--shadow-sm)] md:p-10">
                        <section className="space-y-6">
                            <p
                                className="
                    leading-7
                    text-muted-foreground
                  "
                            >
                                This Privacy Policy describes our
                                policies and procedures on the
                                collection, use, and disclosure
                                of your information when you use
                                the Service and tells you about
                                your privacy rights and how the
                                law protects you.
                            </p>

                            <p
                                className="
                    leading-7
                    text-muted-foreground
                  "
                            >
                                We use your Personal Data to
                                provide and improve the Service.
                                By using the Service, you agree
                                to the collection and use of
                                information in accordance with
                                this Privacy Policy.
                            </p>
                        </section>

                        <section>
                            <h2
                                className="
                    mb-6
                    text-2xl font-semibold
                    tracking-tight
                    text-ink
                  "
                            >
                                Interpretation and Definitions
                            </h2>

                            <div className="space-y-8">
                                <div>
                                    <h3
                                        className="
                        mb-3
                        text-2xl font-semibold
                      "
                                    >
                                        Interpretation
                                    </h3>

                                    <p
                                        className="
                        leading-7
                        text-muted-foreground
                      "
                                    >
                                        The words of which the
                                        initial letter is capitalized
                                        have meanings defined under
                                        the following conditions.
                                    </p>
                                </div>

                                <div>
                                    <h3
                                        className="
                        mb-4
                        text-2xl font-semibold
                      "
                                    >
                                        Definitions
                                    </h3>

                                    <div className="space-y-5">
                                        {[
                                            {
                                                title: "Account",
                                                description:
                                                    "A unique account created for You to access our Service.",
                                            },
                                            {
                                                title: "Company",
                                                description:
                                                    "Refers to ezzzDM.",
                                            },
                                            {
                                                title: "Service",
                                                description:
                                                    "Refers to the Website and automation tools provided by ezzzDM.",
                                            },
                                        ].map((item) => (
                                            <div
                                                key={item.title}
                                                className="
                            flex gap-4
                          "
                                            >
                                                <Info
                                                    className="
                              mt-1 h-5 w-5
                              shrink-0
                              text-secondary
                            "
                                                />

                                                <p
                                                    className="
                              leading-7
                              text-muted-foreground
                            "
                                                >
                                                    <strong className="text-foreground">
                                                        {item.title}
                                                    </strong>{" "}
                                                    {item.description}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2
                                className="
                    mb-6
                    text-2xl font-semibold
                    tracking-tight
                    text-ink
                  "
                            >
                                Collecting and Using Your
                                Personal Data
                            </h2>

                            <div className="space-y-8">
                                <div>
                                    <h3
                                        className="
                        mb-4
                        text-2xl font-semibold
                      "
                                    >
                                        Types of Data Collected
                                    </h3>

                                    <div
                                        className="
                        rounded-2xl
                        border border-border
                        bg-surface
                        p-6
                      "
                                    >
                                        <h4
                                            className="
                          mb-2
                          text-sm font-semibold
                        "
                                        >
                                            Personal Data
                                        </h4>

                                        <p
                                            className="
                          text-sm leading-7
                          text-muted-foreground
                        "
                                        >
                                            We may collect information
                                            such as your email address,
                                            name, and usage analytics
                                            required to provide and
                                            improve the platform.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <h3
                                        className="
                        mb-4
                        text-2xl font-semibold
                      "
                                    >
                                        Use of Your Personal Data
                                    </h3>

                                    <div className="space-y-4">
                                        {[
                                            "To provide and maintain our Service.",
                                            "To manage your account and registration.",
                                            "To communicate updates and notifications.",
                                        ].map((item) => (
                                            <div
                                                key={item}
                                                className="
                            flex gap-4
                          "
                                            >
                                                <CheckCircle2
                                                    className="
                              mt-1 h-5 w-5
                              shrink-0
                              text-ink
                            "
                                                />

                                                <p
                                                    className="
                              leading-7
                              text-muted-foreground
                            "
                                                >
                                                    {item}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2
                                className="
                    mb-6
                    text-2xl font-semibold
                    tracking-tight
                    text-ink
                  "
                            >
                                Retention and Transfer of Data
                            </h2>

                            <div className="space-y-6">
                                <p
                                    className="
                      leading-7
                      text-muted-foreground
                    "
                                >
                                    We retain Personal Data only
                                    for as long as necessary to
                                    comply with legal obligations
                                    and improve the Service.
                                </p>

                                <p
                                    className="
                      leading-7
                      text-muted-foreground
                    "
                                >
                                    Your information may be
                                    processed in jurisdictions where
                                    our operational infrastructure
                                    exists.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2
                                className="
                    mb-6
                    text-2xl font-semibold
                    tracking-tight
                    text-ink
                  "
                            >
                                Contact Us
                            </h2>

                            <div
                                className="
                    flex items-center gap-4
                    rounded-2xl
                    border border-primary/20
                    bg-primary/5
                    p-6
                  "
                            >
                                <div
                                    className="
                      flex h-12 w-12
                      items-center justify-center
                      rounded-2xl
                      bg-primary/10
                    "
                                >
                                    <Mail
                                        className="
                        h-6 w-6
                        text-ink
                      "
                                    />
                                </div>

                                <div>
                                    <p
                                        className="
                        text-sm font-semibold
                      "
                                    >
                                        Email Support
                                    </p>

                                    <a
                                        href="mailto:support@ezzzdm.org"
                                        className="
                        mt-1 block
                        font-semibold
                        text-ink
                        hover:underline
                      "
                                    >
                                        support@ezzzdm.org
                                    </a>
                                </div>
                            </div>
                        </section>
                    </div>

                    <footer className="flex flex-col items-start justify-between gap-4 border-t border-border pb-16 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
                        <p>Questions about your data? Email support@ezzzdm.org.</p>
                        <Link href="/" className={buttonVariants({ variant: "secondary" })}>
                            Back to home
                        </Link>
                    </footer>
                </div>
            </main>
        </div>
    );
}
"use client";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { useAutomations } from "@/hooks/automation.hooks";
import { useUserData } from "@/hooks/user.hooks";

import { InstagramAuthButton } from "../auth/instagram-auth-button";
import { CreateAutomationButton } from "../automation/create-automation-button";
import { OnboardingStep } from "./onboarding-step";

export function SetupProgress() {
    const { data: userData } = useUserData();
    const { data: automations } = useAutomations();

    // Step 2: Connected Instagram if userData?.instaAccounts exists and not empty
    const instaAccounts = userData?.instaAccounts ?? [];
    const isInstagramConnected = Array.isArray(instaAccounts) && instaAccounts.length > 0;

    // Step 3: has at least one automation
    const hasAutomation = !!(automations && automations.length > 0);

    // Calculate progress
    const totalSteps = 3;
    let completedSteps = 1; // Account created is always done
    if (isInstagramConnected) completedSteps += 1;
    if (hasAutomation) completedSteps += 1;

    return (
        <section className="rounded-[16px] border border-border bg-card p-6 shadow-[var(--shadow-sm)] md:p-7">
            <div className="mb-7 flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold tracking-[-0.01em]">
                    Get your first automation live
                </h2>

                <span className="tabular rounded-full bg-paper-sunken px-3 py-1 text-xs font-semibold text-ink-soft">
                    {completedSteps} of {totalSteps} done
                </span>
            </div>

            <ol>
                <OnboardingStep
                    step={1}
                    status="completed"
                    title="Create your account"
                    description="Your workspace is ready."
                />

                <OnboardingStep
                    step={2}
                    status={
                        isInstagramConnected
                            ? "completed"
                            : "active"
                    }
                    title="Connect Instagram"
                    description="Link an Instagram professional account through Instagram's own login so ezzzDM can read comments and send DMs."
                >
                    {!isInstagramConnected && <InstagramAuthButton />}
                </OnboardingStep>

                <OnboardingStep
                    step={3}
                    status={
                        isInstagramConnected
                            ? (hasAutomation ? "completed" : "active")
                            : "pending"
                    }
                    title="Create your first automation"
                    description="Pick a trigger, choose the words to watch for and write the DM people receive."
                >
                    {isInstagramConnected && !hasAutomation && (
                        <CreateAutomationButton variant="accent" />
                    )}
                    {isInstagramConnected && hasAutomation && (
                        <Link
                            href="/automations"
                            className={buttonVariants({ variant: "secondary", size: "sm" })}
                        >
                            See all automations
                        </Link>
                    )}
                </OnboardingStep>
            </ol>
        </section>
    );
}

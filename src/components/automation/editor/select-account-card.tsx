"use client";

import { Check } from "lucide-react";
import { useEffect } from "react";

import { InstagramAuthButton } from "@/components/auth/instagram-auth-button";
import { useAutomationBuilder } from "@/hooks/use-automation-builder";
import { useUserData } from "@/hooks/user.hooks";
import { cn } from "@/lib/utils";

import { useStepIssues } from "@/context/editor-validation-context";

import { EditorCard } from "./editor-card";
import { fallbackImage } from "@/lib/image-fallback";

type InstaAccount = {
    igUserId: string;
    userName?: string;
    name?: string;
    avatar?: string;
};

export function SelectAccountCard() {
    const { data } = useUserData();

    const instaAccounts: InstaAccount[] = data?.instaAccounts || [];

    const {
        state,
        updateBuilder,
    } = useAutomationBuilder();

    const issues = useStepIssues(1);

    // A new automation starts on the first connected account, so there's one less step.
    const firstAccount = instaAccounts[0];
    const hasAccount = Boolean(state.igUserId);
    useEffect(() => {
        if (!hasAccount && firstAccount) {
            updateBuilder({ igUserId: firstAccount.igUserId, instaAccount: firstAccount });
        }
    }, [hasAccount, firstAccount, updateBuilder]);

    return (
        <EditorCard
            step={1}
            issues={issues}
            title="Instagram account"
            description="Which account should this automation watch and reply from?"
        >
            {instaAccounts.length > 0 ? (
                <div role="radiogroup" aria-label="Instagram account" className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {instaAccounts.map((account) => {
                        const isSelected = state.igUserId === account.igUserId;
                        return (
                            <button
                                key={account.igUserId}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() =>
                                    updateBuilder({
                                        igUserId: account.igUserId,
                                        instaAccount: account,
                                    })
                                }
                                className={cn(
                                    "flex items-center justify-between gap-3 rounded-[12px] border p-3 text-left transition-[border-color,background-color,box-shadow] duration-150",
                                    isSelected
                                        ? "border-ink bg-paper shadow-[0_0_0_3px_var(--amber-soft)]"
                                        : "border-border hover:border-border-strong hover:bg-paper"
                                )}
                            >
                                <span className="flex min-w-0 items-center gap-3">
                                    <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border bg-paper-sunken">
                                        {account.avatar ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={account.avatar} alt="" onError={fallbackImage()} className="h-full w-full object-cover" />
                                        ) : null}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block truncate text-sm font-semibold">@{account.userName}</span>
                                        <span className="block truncate text-xs text-muted-foreground">{account.name}</span>
                                    </span>
                                </span>

                                <span
                                    aria-hidden
                                    className={cn(
                                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                                        isSelected ? "border-ink bg-ink text-accent" : "border-border-strong"
                                    )}
                                >
                                    {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                                </span>
                            </button>
                        );
                    })}
                </div>
            ) : (
                <p className="text-sm leading-6 text-muted-foreground">
                    Connect an Instagram professional account to use in this automation.
                </p>
            )}

            <div className="mt-4">
                <InstagramAuthButton
                    variant={instaAccounts.length > 0 ? "secondary" : "primary"}
                    buttonText={instaAccounts.length > 0 ? "Connect another account" : "Connect Instagram"}
                />
            </div>
        </EditorCard>
    );
}

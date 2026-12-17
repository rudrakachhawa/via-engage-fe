"use client";

import { InstagramAuthButton } from "@/components/auth/instagram-auth-button";
import { useUserData } from "@/hooks/user.hooks";
import { AlertModal } from "@/components/ui/alert-modal";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { useState } from "react";
import { removeIgAccountApi } from "@/api/user";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { InstaAccount } from "@/types/api";
import { fallbackImage } from "@/lib/image-fallback";
import { ConnectedAppsSection } from "@/components/connected-apps/connected-apps-section";

export default function IgAccountsPage() {
    const { data: user, refetch: refetchUserData } = useUserData();
    const queryClient = useQueryClient();
    const [selectedAccount, setSelectedAccount] = useState<InstaAccount | null>(null);
    const accounts = user?.instaAccounts || [];

    const {
        mutate: removeAccountMutate,
        status: removeStatus,
    } = useMutation({
        mutationFn: async (igUserId: string) => {
            return removeIgAccountApi(igUserId);
        },
        onSuccess: async () => {
            setSelectedAccount(null);
            refetchUserData();
            // Its automations were deleted with it.
            queryClient.invalidateQueries({ queryKey: ["automations"] });
        },
        onError: (error) => {
            console.error("Failed to remove account:", error);
        },
    });

    const removeLoading = removeStatus === "pending";

    const handleRemoveAccount = () => {
        if (!selectedAccount?.igUserId) return;
        // Prefer id, fallback to userName
        removeAccountMutate(selectedAccount.igUserId);
    };

    return (
        <div className="flex flex-col gap-8">
            <PageHeader
                title="Instagram accounts"
                description="The professional accounts ezzzDM can watch and reply from. Each automation runs on one of them."
                actions={accounts.length > 0 ? (
                    <InstagramAuthButton buttonText="Connect another account" />
                ) : undefined}
            />

            {accounts.length === 0 ? (
                <div className="flex flex-col items-center rounded-[16px] border border-dashed border-border-strong bg-card px-6 py-16 text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/owl.png" alt="" width={56} height={56} className="opacity-90" />
                    <h2 className="mt-5 text-lg font-semibold">No accounts connected</h2>
                    <p className="mt-2 max-w-[46ch] text-sm leading-6 text-muted-foreground">
                        Connect an Instagram business or creator account. You&apos;ll sign in on
                        Instagram itself, and you can remove access here at any time.
                    </p>
                    <div className="mt-6">
                        <InstagramAuthButton />
                    </div>
                </div>
            ) : (
                <ul className="overflow-hidden rounded-[16px] border border-border bg-card shadow-[var(--shadow-sm)]">
                    {accounts.map((account) => (
                        <li
                            key={account.igUserId ?? account.userName}
                            className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 last:border-b-0"
                        >
                            <div className="flex min-w-0 items-center gap-4">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={account.avatar || "/brand/owl.png"}
                                    onError={fallbackImage()}
                                    alt=""
                                    className="h-11 w-11 shrink-0 rounded-full border border-border object-cover"
                                />
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">@{account.userName}</p>
                                    {account.name && (
                                        <p className="truncate text-sm text-muted-foreground">{account.name}</p>
                                    )}
                                </div>
                            </div>

                            <Button
                                variant="danger-ghost"
                                size="sm"
                                onClick={() => setSelectedAccount(account)}
                                aria-label={`Remove @${account.userName}`}
                            >
                                <Trash2 className="h-4 w-4" aria-hidden />
                                <span className="hidden sm:inline">Remove</span>
                            </Button>
                        </li>
                    ))}
                </ul>
            )}

            <ConnectedAppsSection />

            <AlertModal
                open={!!selectedAccount}
                title={`Remove @${selectedAccount?.userName ?? "this account"}?`}
                description={`ezzzDM will stop watching this account. All automations connected to it will be paused and deleted.`}
                confirmText="Remove account"
                destructive
                loading={removeLoading}
                onClose={() =>
                    setSelectedAccount(null)
                }
                onConfirm={handleRemoveAccount}
            />
        </div>
    );
}

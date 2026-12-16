"use client";

import Link from "next/link";

import { useUserData } from "@/hooks/user.hooks";
import { fallbackImage } from "@/lib/image-fallback";

type InstaAccount = {
    igUserId?: string;
    userName?: string;
    name?: string;
    avatar?: string;
};

export function ConnectedAccountsCard() {
    const { data, status } = useUserData();
    const accounts: InstaAccount[] = Array.isArray(data?.instaAccounts) ? data.instaAccounts : [];

    return (
        <section className="rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold">Instagram accounts</h2>
                {accounts.length > 0 && (
                    <Link href="/ig-accounts" className="text-sm font-medium text-ink-soft hover:text-ink hover:underline">
                        Manage
                    </Link>
                )}
            </div>

            {status === "pending" ? (
                <div className="mt-4 h-10 animate-pulse rounded-[10px] bg-paper-sunken" aria-label="Loading accounts" />
            ) : accounts.length === 0 ? (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    No account connected yet. Connect one to start watching comments and DMs.
                </p>
            ) : (
                <ul className="mt-4 flex flex-col gap-3">
                    {accounts.map((account) => (
                        <li key={account.igUserId ?? account.userName} className="flex items-center gap-3">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={account.avatar || "/brand/owl.png"}
                                onError={fallbackImage()}
                                alt=""
                                className="h-9 w-9 rounded-full border border-border object-cover"
                            />
                            <span className="min-w-0">
                                <span className="block truncate text-sm font-semibold">@{account.userName}</span>
                                {account.name && (
                                    <span className="block truncate text-xs text-muted-foreground">{account.name}</span>
                                )}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

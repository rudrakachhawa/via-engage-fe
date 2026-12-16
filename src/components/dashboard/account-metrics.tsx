"use client";

import Link from "next/link";

import { AutomationStatusBadge } from "@/components/automation/automation-status-badge";
import { TriggerBadge } from "@/components/automation/trigger-badge";
import type { AccountMetrics as AccountMetricsData } from "@/api/user";
import { useAccountMetrics, useUserData } from "@/hooks/user.hooks";
import { fallbackImage } from "@/lib/image-fallback";
import type { InstaAccount } from "@/types/api";

const FOLLOWERS_HELP =
    "People who weren't following you and followed after a comment automation asked them to (“Ask them to follow first”).";

/** Only comment automations can ask people to follow, so only they gain followers. */
const gainsFollowers = (triggerType: string | null) => triggerType === "COMMENT";

/**
 * Results per connected Instagram account: how often its automations ran and the
 * followers they gained, overall and per automation.
 */
export function AccountMetrics() {
    const { data: user } = useUserData();
    const accounts: InstaAccount[] = Array.isArray(user?.instaAccounts) ? user.instaAccounts : [];
    const { data: metrics, status } = useAccountMetrics(accounts.length > 0);

    if (accounts.length === 0) {
        return (
            <div className="rounded-[16px] border border-dashed border-border-strong bg-card px-6 py-14 text-center">
                <h2 className="text-lg font-semibold">No accounts connected</h2>
                <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-6 text-muted-foreground">
                    Connect an Instagram account and create an automation to see its results here.
                </p>
                <Link href="/ig-accounts" className="mt-4 inline-block text-sm font-semibold text-ink underline-offset-2 hover:underline">
                    Connect an account
                </Link>
            </div>
        );
    }

    if (status === "pending") {
        return (
            <div className="rounded-[16px] border border-border bg-card p-6 shadow-[var(--shadow-sm)]" aria-busy="true" aria-label="Loading metrics">
                <span className="block h-10 w-48 animate-pulse rounded bg-paper-sunken" />
                <span className="mt-4 block h-24 animate-pulse rounded-[12px] bg-paper-sunken" />
            </div>
        );
    }

    if (status === "error") {
        return (
            <p className="rounded-[16px] border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
                Metrics couldn&apos;t be loaded right now. Try again in a moment.
            </p>
        );
    }

    return (
        <ul className="flex flex-col gap-6">
            {accounts.map((account) => (
                <AccountBlock
                    key={account.igUserId}
                    account={account}
                    metrics={metrics?.find((item) => item.igUserId === account.igUserId)}
                />
            ))}
        </ul>
    );
}

function AccountBlock({ account, metrics }: { account: InstaAccount; metrics?: AccountMetricsData }) {
    const automations = metrics?.automations ?? [];

    return (
        <li className="rounded-[16px] border border-border bg-card px-5 py-5 shadow-[var(--shadow-sm)] md:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={account.avatar || "/brand/owl.png"}
                        onError={fallbackImage()}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-full border border-border object-cover"
                    />
                    <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">@{account.userName}</span>
                        {account.name && <span className="block truncate text-xs text-muted-foreground">{account.name}</span>}
                    </span>
                </div>

                <dl className="grid grid-cols-2 gap-3 sm:flex sm:gap-8">
                    <Stat label="Times automations ran" value={metrics?.runs ?? 0} />
                    <Stat
                        label="Followers gained"
                        value={metrics?.followersGained ?? 0}
                        note={metrics?.followersGainedLast30Days ? `${metrics.followersGainedLast30Days.toLocaleString()} in the last 30 days` : undefined}
                        title={FOLLOWERS_HELP}
                    />
                </dl>
            </div>

            {automations.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">No automations on this account yet.</p>
            ) : (
                <div className="mt-4 overflow-x-auto rounded-[12px] border border-border">
                    <table className="w-full min-w-[460px] text-sm">
                        <thead className="bg-paper text-left text-xs text-muted-foreground">
                            <tr>
                                <th scope="col" className="px-4 py-2.5 font-medium">Automation</th>
                                <th scope="col" className="px-4 py-2.5 text-right font-medium">Ran</th>
                                <th scope="col" className="px-4 py-2.5 text-right font-medium" title={FOLLOWERS_HELP}>
                                    Followers gained
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {automations.map((automation) => (
                                <tr key={automation.id} className="border-t border-border">
                                    <td className="px-4 py-3">
                                        <Link
                                            href={`/automations/${automation.id}`}
                                            className="block truncate font-semibold hover:underline"
                                        >
                                            {automation.name || "Untitled automation"}
                                        </Link>
                                        <span className="mt-1 flex flex-wrap items-center gap-2">
                                            {automation.triggerType && <TriggerBadge triggerType={automation.triggerType} />}
                                            <AutomationStatusBadge isActive={automation.isActive} />
                                        </span>
                                    </td>
                                    <td className="tabular px-4 py-3 text-right font-semibold">
                                        {automation.runs.toLocaleString()}
                                        <span className="sr-only"> times</span>
                                    </td>
                                    <td className="tabular px-4 py-3 text-right font-semibold">
                                        {gainsFollowers(automation.triggerType) ? (
                                            automation.followersGained.toLocaleString()
                                        ) : (
                                            <span
                                                className="font-normal text-muted-foreground"
                                                title="Only comment automations can ask people to follow."
                                            >
                                                <span aria-hidden>—</span>
                                                <span className="sr-only">Not applicable</span>
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </li>
    );
}

function Stat({ label, value, note, title }: { label: string; value: number; note?: string; title?: string }) {
    return (
        <div className="min-w-0 sm:text-right" title={title}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="tabular text-2xl font-semibold leading-tight">{value.toLocaleString()}</dd>
            {note && <dd className="text-xs text-success">{note}</dd>}
        </div>
    );
}

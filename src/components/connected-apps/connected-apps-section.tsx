"use client";

import { formatDistanceToNow } from "date-fns";
import { Bot, Unplug } from "lucide-react";
import { useState } from "react";

import type { ConnectedApp } from "@/api/connect.api";
import { AlertModal } from "@/components/ui/alert-modal";
import { Button } from "@/components/ui/button";
import { useConnectedApps, useDisconnectApp } from "@/hooks/connected-apps.hooks";
import { getErrorMessage } from "@/lib/api-error";

const ago = (date: string) => formatDistanceToNow(new Date(date), { addSuffix: true });

/** AI assistants (MCP clients) the user connected, with a Disconnect button. */
export function ConnectedAppsSection() {
    const { data: apps, isPending, isError } = useConnectedApps();
    const disconnect = useDisconnectApp();
    const [selected, setSelected] = useState<ConnectedApp | null>(null);

    return (
        <section className="flex flex-col gap-4">
            <div>
                <h2 className="text-lg font-semibold tracking-[-0.01em]">Connected apps</h2>
                <p className="mt-1 max-w-[62ch] text-sm leading-6 text-muted-foreground">
                    AI assistants like Claude and ChatGPT that you allowed to use EzzzDM for you.
                    Disconnecting one stops its access at once.
                </p>
            </div>

            {isPending ? (
                <div className="h-20 animate-pulse rounded-[16px] border border-border bg-card" />
            ) : isError ? (
                <p className="text-sm text-danger">We couldn&apos;t load your connected apps. Refresh to try again.</p>
            ) : apps.length === 0 ? (
                <div className="rounded-[16px] border border-dashed border-border-strong bg-card px-5 py-6 text-sm leading-6 text-muted-foreground">
                    No apps connected. Add EzzzDM as a connector in your AI assistant and approve it here.
                </div>
            ) : (
                <ul className="overflow-hidden rounded-[16px] border border-border bg-card shadow-[var(--shadow-sm)]">
                    {apps.map((app) => (
                        <li
                            key={app.grantId}
                            className="flex flex-col gap-3 border-b border-border px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex min-w-0 items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-paper">
                                    <Bot className="h-5 w-5 text-ink-soft" aria-hidden />
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">{app.clientName}</p>
                                    <p className="text-sm text-muted-foreground">
                                        Connected {ago(app.connectedAt)} ·{" "}
                                        {app.lastUsedAt ? `last used ${ago(app.lastUsedAt)}` : "not used yet"}
                                    </p>
                                    <ul className="mt-2 flex flex-wrap gap-1.5">
                                        {app.scopes.map((scope) => (
                                            <li
                                                key={scope.scope}
                                                title={scope.description}
                                                className="rounded-full border border-border bg-paper px-2.5 py-0.5 text-xs font-medium text-ink-soft"
                                            >
                                                {scope.scope}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <Button
                                variant="danger-ghost"
                                size="sm"
                                className="self-start sm:self-center"
                                onClick={() => setSelected(app)}
                                aria-label={`Disconnect ${app.clientName}`}
                            >
                                <Unplug className="h-4 w-4" aria-hidden />
                                Disconnect
                            </Button>
                        </li>
                    ))}
                </ul>
            )}

            {disconnect.isError && (
                <p role="alert" className="text-sm font-medium text-danger">
                    {getErrorMessage(disconnect.error)}
                </p>
            )}

            <AlertModal
                open={!!selected}
                title={`Disconnect ${selected?.clientName ?? "this app"}?`}
                description="It loses access to your EzzzDM account right away. Your automations and posts stay as they are. To use it again, connect it from the assistant."
                confirmText="Disconnect"
                destructive
                loading={disconnect.isPending}
                onClose={() => setSelected(null)}
                onConfirm={() => {
                    if (!selected) return;
                    disconnect.mutate(selected.grantId, { onSettled: () => setSelected(null) });
                }}
            />
        </section>
    );
}

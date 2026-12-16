"use client"
import { Workflow } from "lucide-react";

import { AutomationCard, AutomationRow, type AutomationRowData } from "./automation-row";
import { CreateAutomationButton } from "./create-automation-button";

interface AutomationListProps {
    automations: AutomationRowData[];
    isFilterApplied: boolean;
    status: "pending" | "error" | "success";
}

const COLUMNS = ["Automation", "Watching for", "Account", "Status", "Created"];

export function AutomationList({
    automations,
    isFilterApplied,
    status
}: AutomationListProps) {
    const isEmpty = Array.isArray(automations) && automations.length === 0;
    const showNoResults = Boolean(isFilterApplied) && isEmpty;
    const showFirstRun = !isFilterApplied && isEmpty && status === "success";

    if (showFirstRun) {
        return (
            <div className="flex flex-col items-center rounded-[16px] border border-dashed border-border-strong bg-card px-6 py-16 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-ink text-accent">
                    <Workflow className="h-6 w-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-lg font-semibold">No automations yet</h2>
                <p className="mt-2 max-w-[44ch] text-sm leading-6 text-muted-foreground">
                    An automation watches one Instagram account for a comment, DM or story reply
                    with your keywords, and sends the reply you write.
                </p>
                <div className="mt-6">
                    <CreateAutomationButton variant="accent" label="Create your first automation" />
                </div>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-[16px] border border-border bg-card shadow-[var(--shadow-sm)]">
            <div className="md:hidden">
                {status === "pending" ? (
                    <ul aria-busy className="divide-y divide-border">
                        {[0, 1, 2].map((i) => (
                            <li key={i} className="px-4 py-4">
                                <span className="block h-4 w-40 animate-pulse rounded bg-paper-sunken" />
                                <span className="mt-2 block h-3 w-24 animate-pulse rounded bg-paper-sunken" />
                                <span className="mt-3 block h-5 w-32 animate-pulse rounded bg-paper-sunken" />
                            </li>
                        ))}
                    </ul>
                ) : status === "error" ? (
                    <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                        We couldn&apos;t load your automations. Check your connection and refresh the page.
                    </p>
                ) : showNoResults ? (
                    <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                        No automations match these filters.
                    </p>
                ) : (
                    <ul className="divide-y divide-border">
                        {automations?.map((automation, index) => (
                            <AutomationCard key={automation.id ?? index} automation={automation} />
                        ))}
                    </ul>
                )}
            </div>
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[760px] text-left">
                    <thead className="border-b border-border bg-paper-sunken/60">
                        <tr>
                            {COLUMNS.map((item) => (
                                <th
                                    key={item}
                                    scope="col"
                                    className="px-5 py-3 text-xs font-semibold text-muted-foreground"
                                >
                                    {item}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody aria-busy={status === "pending"}>
                        {status === "pending" ? (
                            [0, 1, 2, 3].map((i) => (
                                <tr key={i} className="border-b border-border last:border-b-0">
                                    <td className="px-5 py-4">
                                        <span className="block h-4 w-44 animate-pulse rounded bg-paper-sunken" />
                                        <span className="mt-2 block h-3 w-28 animate-pulse rounded bg-paper-sunken" />
                                    </td>
                                    <td className="px-5 py-4"><span className="block h-5 w-24 animate-pulse rounded bg-paper-sunken" /></td>
                                    <td className="px-5 py-4"><span className="block h-6 w-28 animate-pulse rounded-full bg-paper-sunken" /></td>
                                    <td className="px-5 py-4"><span className="block h-5 w-16 animate-pulse rounded-full bg-paper-sunken" /></td>
                                    <td className="px-5 py-4"><span className="block h-4 w-20 animate-pulse rounded bg-paper-sunken" /></td>
                                </tr>
                            ))
                        ) : status === "error" ? (
                            <tr>
                                <td colSpan={COLUMNS.length} className="px-5 py-12 text-center text-sm text-muted-foreground">
                                    We couldn&apos;t load your automations. Check your connection and refresh the page.
                                </td>
                            </tr>
                        ) : showNoResults ? (
                            <tr>
                                <td colSpan={COLUMNS.length} className="px-5 py-12 text-center text-sm text-muted-foreground">
                                    No automations match these filters.
                                </td>
                            </tr>
                        ) : (
                            automations?.map(
                                (automation, index) => (
                                    <AutomationRow
                                        key={automation.id ?? index}
                                        automation={automation}
                                    />
                                )
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

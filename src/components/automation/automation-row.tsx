"use client"
import { format } from "date-fns";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { AutomationStatusBadge } from "./automation-status-badge";
import { KeywordChip } from "./keyword-chip";
import { TriggerBadge } from "./trigger-badge";

export interface AutomationRowData {
    id?: string;
    instaAccount?: {
        userName?: string;
        name?: string;
        avatar?: string;
    };
    igUserId?: string;
    name?: string;
    description?: string;
    triggerType?:
    | "COMMENT"
    | "DM"
    | "STORY_REPLY";
    keywords?: string[];
    isActive?: boolean;
    createdAt?: string;
}

interface AutomationRowProps {
    automation: AutomationRowData;
}

export function AutomationRow({
    automation,
}: AutomationRowProps) {
    const router = useRouter();

    if (!automation) {
        // Safety: Don't render row if automation is missing
        return null;
    }
    const {
        id,
        instaAccount,
        name,
        description,
        triggerType,
        keywords = [],
        isActive,
        createdAt
    } = automation;

    const displayName = name || "Untitled automation";
    const displayIsActive = typeof isActive === "boolean" ? isActive : false;

    let formattedCreatedAt = "–";
    if (createdAt && !isNaN(Date.parse(createdAt))) {
        formattedCreatedAt = format(new Date(createdAt), "MMM d, yyyy");
    }

    const hasInstaAccount = !!instaAccount?.userName;

    const open = () => {
        if (id) {
            router.push(`/automations/${id}`);
        }
    };

    return (
        <tr
            className="group cursor-pointer border-b border-border transition-colors last:border-b-0 hover:bg-paper focus-visible:bg-paper"
            onClick={open}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    open();
                }
            }}
            tabIndex={0}
            role="link"
            aria-label={`Open ${displayName}`}
        >
            <td className="max-w-[320px] px-5 py-4 align-top">
                <span className="block truncate text-sm font-semibold text-ink group-hover:underline">
                    {displayName}
                </span>
                <span className="mt-1 block truncate text-sm text-muted-foreground">
                    {description || (triggerType ? <TriggerBadge triggerType={triggerType} /> : "No trigger chosen yet")}
                </span>
                {description && triggerType && (
                    <span className="mt-1.5 block">
                        <TriggerBadge triggerType={triggerType} />
                    </span>
                )}
            </td>

            <td className="px-5 py-4 align-top">
                {keywords.length > 0 ? (
                    <span className="flex max-w-[220px] flex-wrap gap-1.5">
                        {keywords.slice(0, 3).map((k) => (
                            <KeywordChip key={k}>{k}</KeywordChip>
                        ))}
                        {keywords.length > 3 && (
                            <span className="self-center text-xs text-muted-foreground">+{keywords.length - 3}</span>
                        )}
                    </span>
                ) : (
                    <span className="text-sm text-muted-foreground">–</span>
                )}
            </td>

            <td className="px-5 py-4 align-top">
                {hasInstaAccount ? (
                    <span className="flex items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={instaAccount?.avatar || "/brand/owl.png"}
                            alt=""
                            className="h-7 w-7 rounded-full border border-border object-cover"
                            onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src = "/brand/owl.png";
                            }}
                        />
                        <span className="text-sm font-medium">@{instaAccount?.userName}</span>
                    </span>
                ) : (
                    <span className="text-sm text-muted-foreground">–</span>
                )}
            </td>

            <td className="px-5 py-4 align-top">
                <AutomationStatusBadge isActive={displayIsActive} />
            </td>

            <td className="tabular whitespace-nowrap px-5 py-4 align-top text-sm text-muted-foreground">
                {formattedCreatedAt}
            </td>
        </tr>
    );
}

/** Phone-sized layout: one tappable card per automation, nothing hidden off-screen. */
export function AutomationCard({ automation }: AutomationRowProps) {
    if (!automation) return null;
    const { id, instaAccount, name, description, triggerType, keywords = [], isActive } = automation;
    const displayName = name || "Untitled automation";

    return (
        <li>
            <Link
                href={id ? `/automations/${id}` : "/automations"}
                className="block px-4 py-4 transition-colors hover:bg-paper focus-visible:bg-paper focus-visible:outline-none"
            >
                <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-ink">{displayName}</span>
                        {description && (
                            <span className="mt-0.5 block truncate text-sm text-muted-foreground">{description}</span>
                        )}
                    </span>
                    <span className="shrink-0">
                        <AutomationStatusBadge isActive={typeof isActive === "boolean" ? isActive : false} />
                    </span>
                </span>
                <span className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
                    {triggerType ? <TriggerBadge triggerType={triggerType} /> : <span>No trigger chosen yet</span>}
                    {instaAccount?.userName && <span className="truncate">@{instaAccount.userName}</span>}
                </span>
                {keywords.length > 0 && (
                    <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {keywords.slice(0, 4).map((k) => (
                            <KeywordChip key={k}>{k}</KeywordChip>
                        ))}
                        {keywords.length > 4 && (
                            <span className="self-center text-xs text-muted-foreground">+{keywords.length - 4}</span>
                        )}
                    </span>
                )}
            </Link>
        </li>
    );
}

"use client";
import { ChevronDown, X } from "lucide-react";
import { useState, useMemo } from "react";

import { useUserData } from "@/hooks/user.hooks";

interface AutomationFiltersProps {
    onChange: (filters: { [key: string]: string }) => void;
}

type Option = { label: string; value: string };

const BASE_FILTER_CONFIG: { key: string; label: string; options: Option[] }[] = [
    {
        key: 'trigger',
        label: "Trigger",
        options: [
            { label: "All triggers", value: "All" },
            { label: "Comment", value: "COMMENT" },
            { label: "DM", value: "DM" },
            { label: "Story reply", value: "STORY_REPLY" },
        ],
    },
    {
        key: 'status',
        label: "Status",
        options: [
            { label: "Any status", value: "All" },
            { label: "Live", value: "Active" },
            { label: "Paused", value: "Inactive" },
        ],
    },
];

const DEFAULT_FILTERS = {
    "ig-account": "All",
    "trigger": "All",
    "status": "All"
};

export function AutomationFilters({ onChange }: AutomationFiltersProps) {
    const { data: userData } = useUserData();

    // Generate IG Account options from userData
    const igAccountOptions = useMemo<Option[]>(() => {
        const base = [{ label: "All accounts", value: "All" }];
        if (
            userData &&
            Array.isArray(userData.instaAccounts) &&
            userData.instaAccounts.length > 0
        ) {
            return base.concat(
                userData.instaAccounts.map((account: { userName?: string; igUserId?: string }) => ({
                    label: account.userName
                        ? `@${account.userName}`
                        : account.igUserId || "Account",
                    value: account.igUserId ?? "",
                }))
            );
        }
        return base;
    }, [userData]);

    const [filters, setFilters] = useState<{ [key: string]: string }>(DEFAULT_FILTERS);

    // Handles change for all select boxes
    const handleChange = (key: string, value: string) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onChange(newFilters);
    };

    const clearFilters = () => {
        setFilters(DEFAULT_FILTERS);
        onChange(DEFAULT_FILTERS);
    };

    const isFiltered = Object.values(filters).some((value) => value !== "All");

    // Build filter config dynamically to include generated ig-account options
    const filterConfig = useMemo(() => {
        return [
            {
                key: 'ig-account',
                label: "Instagram account",
                options: igAccountOptions,
            },
            ...BASE_FILTER_CONFIG,
        ];
    }, [igAccountOptions]);

    return (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter automations">
            {filterConfig.map((filter) => {
                const isSet = (filters[filter.key] || "All") !== "All";
                return (
                    <div key={filter.key} className="relative">
                        <label className="sr-only" htmlFor={`automation-filter-${filter.key}`}>
                            {filter.label}
                        </label>

                        <select
                            id={`automation-filter-${filter.key}`}
                            className={`
                h-9 appearance-none
                rounded-full border
                pl-3.5 pr-9
                text-sm font-medium
                outline-none
                transition-colors
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink
                ${isSet
                                    ? "border-ink bg-ink text-white"
                                    : "border-input bg-card text-ink hover:border-border-strong"
                                }
              `}
                            value={filters[filter.key] || "All"}
                            onChange={e => handleChange(filter.key, e.target.value)}
                        >
                            {filter.options.map((option) => (
                                <option key={option.value} value={option.value} className="bg-card text-ink">
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            aria-hidden
                            className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${isSet ? "text-white" : "text-muted-foreground"}`}
                        />
                    </div>
                );
            })}

            {isFiltered && (
                <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-paper-sunken hover:text-ink"
                >
                    <X className="h-3.5 w-3.5" aria-hidden />
                    Clear
                </button>
            )}
        </div>
    );
}

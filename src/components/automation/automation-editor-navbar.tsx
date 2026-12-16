"use client";

import {
    AlertTriangle,
    ArrowLeft,
    Loader2,
    Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { AlertModal } from "@/components/ui/alert-modal";
import { useEditorValidation } from "@/context/editor-validation-context";
import { useAutomationBuilder } from "@/hooks/use-automation-builder";
import { Switch } from "../ui/switch";
import { getPlanLimitMessage } from "@/lib/api-error";

export function AutomationEditorNavbar() {
    const router = useRouter();
    const {
        state,
        updateBuilder,
        togglePending,
        savePending,
        deletePending,
        saveAutomation,
        saveAutomationAsync,
        deleteAutomation,
        toggleAutomation,
        toggleError,
    } = useAutomationBuilder();

    const { issues, showIssues, setShowIssues } = useEditorValidation();

    const [confirmDelete, setConfirmDelete] = useState(false);
    const [goingLive, setGoingLive] = useState(false);
    const [liveError, setLiveError] = useState<string | null>(null);
    const [livePlanLimit, setLivePlanLimit] = useState(false);

    const isActive = state.isActive;

    const revealIssues = () => {
        setShowIssues(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleToggle = async () => {
        setLiveError(null);

        if (isActive) {
            updateBuilder({ isActive: false });
            toggleAutomation();
            return;
        }

        if (issues.length > 0) {
            revealIssues();
            return;
        }

        // Going live: save first so the backend checks what is on screen.
        setGoingLive(true);
        try {
            await saveAutomationAsync();
            updateBuilder({ isActive: true });
            toggleAutomation();
        } catch (err) {
            setLiveError(
                getPlanLimitMessage(err) ??
                    "We couldn't save your changes, so the automation is still paused. Please try again."
            );
            setLivePlanLimit(Boolean(getPlanLimitMessage(err)));
        } finally {
            setGoingLive(false);
        }
    };

    const handleSave = () => {
        if (isActive && issues.length > 0) {
            revealIssues();
            return;
        }
        saveAutomation();
    };

    const serverError = (toggleError as {
        response?: { data?: { missingFields?: string[]; code?: string; error?: string } };
    } | null)?.response?.data;
    const serverMissing = serverError?.missingFields;
    const togglePlanLimit = getPlanLimitMessage(toggleError);
    const showUpgrade = liveError ? livePlanLimit : Boolean(togglePlanLimit);
    const toggleMessage = toggleError
        ? togglePlanLimit
            ? togglePlanLimit
            : serverMissing?.length
            ? `Instagram setup is incomplete, so it can't go live yet. Missing: ${serverMissing.join(", ")}.`
            : serverError?.code === "INSTA_TOKEN_EXPIRED" || serverError?.code === "INSTA_NOT_CONNECTED"
                ? serverError.error ?? "Please reconnect your Instagram account."
                : "We couldn't change the status. Please try again."
        : null;

    const visibleIssues = showIssues ? issues : [];
    const nameMissing = visibleIssues.some((issue) => issue.field === "name");

    return (
        <header className="sticky top-14 z-20 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85 lg:top-0">
            <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => router.back()}
                        aria-label="Back"
                        className="shrink-0"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Button>

                    <div className="min-w-0 flex-1">
                        <label htmlFor="automation-name" className="sr-only">Automation name</label>
                        <input
                            id="automation-name"
                            value={state.name || ""}
                            onChange={(e) => {
                                updateBuilder({ name: e.target.value });
                            }}
                            className={`w-full truncate rounded-md border-none px-1 py-0.5 font-display text-xl ${nameMissing ? "bg-accent-soft ring-2 ring-accent" : "bg-transparent"} font-bold tracking-[-0.02em] text-ink outline-none transition-colors placeholder:text-muted-foreground hover:bg-paper focus:bg-paper md:text-2xl`}
                            placeholder="Name this automation (required)"
                            aria-invalid={nameMissing || undefined}
                            aria-describedby={nameMissing ? "automation-name-error" : undefined}
                        />

                        {nameMissing && (
                            <p id="automation-name-error" className="px-1 text-xs font-medium text-accent-ink">
                                A name is required before this automation can go live.
                            </p>
                        )}

                        <label htmlFor="automation-description" className="sr-only">Description</label>
                        <input
                            id="automation-description"
                            value={state.description || ""}
                            onChange={(e) => {
                                updateBuilder({ description: e.target.value });
                            }}
                            className="w-full truncate rounded-md border-none bg-transparent px-1 py-0.5 text-sm text-muted-foreground outline-none transition-colors placeholder:text-muted-foreground/70 hover:bg-paper focus:bg-paper"
                            placeholder="Add a short description"
                        />
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <div className="mr-1 flex h-10 items-center gap-2.5 rounded-[10px] border border-border px-3">
                        <span
                            className={`text-sm font-semibold ${isActive ? "text-success" : "text-muted-foreground"}`}
                            aria-hidden
                        >
                            {goingLive ? "Saving…" : isActive ? "Live" : "Paused"}
                        </span>
                        <Switch
                            checked={isActive}
                            onCheckedChange={handleToggle}
                            disabled={togglePending || goingLive}
                            aria-label={isActive ? "Pause automation" : "Turn automation on"}
                        />
                    </div>

                    <Button
                        variant="danger-ghost"
                        onClick={() => setConfirmDelete(true)}
                        disabled={deletePending}
                        aria-label="Delete automation"
                    >
                        <Trash2 className="h-4 w-4" aria-hidden />
                        <span className="hidden sm:inline">Delete</span>
                    </Button>

                    <Button
                        onClick={handleSave}
                        disabled={savePending}
                        className="ml-auto min-w-[128px] md:ml-0"
                    >
                        {savePending ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                                Saving…
                            </>
                        ) : (
                            "Save changes"
                        )}
                    </Button>
                </div>
            </div>

            {(visibleIssues.length > 0 || liveError || toggleMessage) && (
                <div className="border-t border-border bg-card">
                    <div className="mx-auto max-w-[1320px] px-4 py-3 md:px-8">
                        {visibleIssues.length > 0 && (
                            <div role="alert" className="rounded-[12px] border border-accent bg-accent-soft p-4 text-ink">
                                <p className="flex items-center gap-2 text-sm font-semibold">
                                    <AlertTriangle className="h-4 w-4 text-accent-ink" aria-hidden />
                                    Fill in {visibleIssues.length === 1 ? "this detail" : `these ${visibleIssues.length} details`} before this automation can go live
                                </p>
                                <ul className="mt-2 grid gap-1 pl-6 text-sm sm:grid-cols-2">
                                    {visibleIssues.map((issue) => (
                                        <li key={issue.message} className="list-disc marker:text-accent-ink">
                                            <a
                                                href={issue.field === "name" ? "#automation-name" : `#editor-step-${issue.step}`}
                                                className="underline-offset-2 hover:underline"
                                            >
                                                <span className="text-muted-foreground">{issue.field === "name" ? "Name" : `Step ${issue.step}`}:</span> {issue.message}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {(liveError || toggleMessage) && (
                            <p role="alert" className="mt-2 rounded-[10px] bg-danger-soft px-4 py-2.5 text-sm font-medium text-danger first:mt-0">
                                {liveError || toggleMessage}
                                {showUpgrade && (
                                    <>
                                        {" "}
                                        <Link href="/billing" className="font-semibold underline underline-offset-2">
                                            See plans
                                        </Link>
                                    </>
                                )}
                            </p>
                        )}
                    </div>
                </div>
            )}

            <AlertModal
                open={confirmDelete}
                title="Delete this automation?"
                description={`"${state.name || "Untitled"}" will stop replying and be removed. This can't be undone.`}
                confirmText="Delete automation"
                destructive
                loading={deletePending}
                onClose={() => setConfirmDelete(false)}
                onConfirm={deleteAutomation}
            />
        </header>
    );
}

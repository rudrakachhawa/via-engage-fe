"use client";

import { useEffect, useId, useRef } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "./button";

interface AlertModalProps {
    open: boolean;

    title: string;

    description: string;

    confirmText?: string;

    cancelText?: string;

    loading?: boolean;

    onConfirm: () => void;

    onClose: () => void;

    destructive?: boolean;
}

export function AlertModal({
    open,
    title,
    description,
    confirmText = "Confirm",
    cancelText = "Cancel",
    loading = false,
    onConfirm,
    onClose,
    destructive = false,
}: AlertModalProps) {
    const titleId = useId();
    const descriptionId = useId();
    const cancelRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;

        cancelRef.current?.focus();

        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape" && !loading) {
                onClose();
            }
        }

        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [open, loading, onClose]);

    if (!open) return null;

    return (
        <div
            className="animate-fade fixed inset-0 z-[100] flex items-end justify-center bg-ink/55 p-4 sm:items-center"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) onClose();
            }}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                className="animate-rise w-full max-w-md rounded-[16px] border border-border bg-card p-6 shadow-[var(--shadow-lg)]"
            >
                <h2 id={titleId} className="text-lg font-semibold tracking-[-0.01em]">
                    {title}
                </h2>

                <p
                    id={descriptionId}
                    className="mt-2 whitespace-pre-line text-sm leading-6 text-muted-foreground"
                >
                    {description}
                </p>

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <Button
                        ref={cancelRef}
                        variant="secondary"
                        onClick={onClose}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        variant={destructive ? "danger" : "primary"}
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                        {loading ? "Please wait…" : confirmText}
                    </Button>
                </div>
            </div>
        </div>
    );
}

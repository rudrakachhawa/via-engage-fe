"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/logo";

import { AppSidebar } from "./app-sidebar";

/** Small screens only: a navy bar with the rail as a drawer. */
export function AppTopbar() {
    const [open, setOpen] = useState(false);
    useEffect(() => {
        if (!open) return;
        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape") setOpen(false);
        }
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [open]);

    return (
        <>
            <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-rail px-4 lg:hidden">
                <Logo tone="light" href="/dashboard" size={26} />

                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Open menu"
                    aria-expanded={open}
                    className="flex h-10 w-10 items-center justify-center rounded-[10px] text-white hover:bg-rail-raised"
                >
                    <Menu className="h-5 w-5" />
                </button>
            </header>

            {open && (
                <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
                    <div
                        className="animate-fade absolute inset-0 bg-ink/50"
                        onClick={() => setOpen(false)}
                    />
                    <div
                        className="absolute inset-y-0 left-0 flex animate-[owl-rise_260ms_var(--ease-out)_both]"
                        onClick={(event) => {
                            if ((event.target as HTMLElement).closest("a")) setOpen(false);
                        }}
                    >
                        <AppSidebar onNavigate={() => setOpen(false)} />
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Close menu"
                            className="ml-2 mt-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-rail text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

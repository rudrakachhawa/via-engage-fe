"use client"
import { LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useAppDispatch, useUserState } from "@/store/hooks";
import { clearUser } from "@/store/slices/userSlice";
import { clearAllStorage } from "@/utils/localStorageUtility";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

/** Signed-in user, with sign out. Lives at the bottom of the rail. */
export function ProfileAvatar({ compact = false }: { compact?: boolean } = {}) {
    const { avatar: avatarUrl, name, email } = useUserState();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (!menuOpen) return;

        function handleDocumentClick(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setMenuOpen(false);
            }
        }

        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape") setMenuOpen(false);
        }

        document.addEventListener("mousedown", handleDocumentClick);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("mousedown", handleDocumentClick);
            document.removeEventListener("keydown", handleKey);
        };
    }, [menuOpen]);

    const handleLogout = () => {
        clearAllStorage()
        dispatch(clearUser())
        // End the Firebase session too, so its token can't be used afterwards.
        signOut(auth).catch(() => { /* already signed out */ })
    };

    const displayName = name || email || "Your account";
    const initial = (displayName || "?").trim().charAt(0).toUpperCase();

    return (
        <div className="relative" ref={menuRef}>
            <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={compact ? `Account: ${displayName}` : undefined}
                className={`flex w-full items-center gap-3 rounded-[10px] text-left transition-colors hover:bg-rail-raised ${compact ? "justify-center p-1" : "px-2 py-2"}`}
            >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-rail-raised text-sm font-semibold text-white ring-1 ring-white/15">
                    {avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={avatarUrl}
                            alt=""
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                    ) : (
                        initial
                    )}
                </span>
                {!compact && <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-white">{displayName}</span>
                    {name && email && (
                        <span className="block truncate text-xs text-rail-text">{email}</span>
                    )}
                </span>}
            </button>

            {menuOpen && (
                <div
                    role="menu"
                    className={`animate-fade absolute bottom-full left-0 z-50 mb-2 ${compact ? "w-44" : "right-0"} overflow-hidden rounded-[12px] border border-border bg-popover p-1 text-foreground shadow-[var(--shadow-lg)]`}
                >
                    <button
                        role="menuitem"
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-danger transition-colors hover:bg-danger-soft"
                    >
                        <LogOut className="h-4 w-4" aria-hidden />
                        Sign out
                    </button>
                </div>
            )}
        </div>
    );
}

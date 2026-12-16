"use client";

import { useUserData } from "@/hooks/user.hooks";

/**
 * Shows its children only to admins. The backend checks the role on every
 * /admin request, so this only spares other users a broken page.
 */
export function AdminGuard({ children }: { children: React.ReactNode }) {
    const { data: user, status } = useUserData();
    if (status === "pending") {
        return <div className="h-40 animate-pulse rounded-[16px] bg-paper-sunken" aria-busy="true" aria-label="Loading" />;
    }
    if (user?.role !== "ADMIN") {
        return (
            <p className="rounded-[16px] border border-border bg-card px-6 py-14 text-center text-sm text-muted-foreground">
                This page is for ezzzDM admins.
            </p>
        );
    }
    return <>{children}</>;
}

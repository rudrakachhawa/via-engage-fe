"use client";

import { useRouter } from "next/navigation";

import { useUserState } from "@/store/hooks";

/** Signed-in visitors go to the dashboard, everyone else to login. */
export function useAuthCta() {
    const router = useRouter();
    const { id: userId } = useUserState();
    const isAuthenticated = Boolean(userId);

    const go = () => {
        router.push(isAuthenticated ? "/dashboard" : "/login");
    };

    return { isAuthenticated, go };
}

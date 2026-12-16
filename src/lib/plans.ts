import type { PlanTier } from "@/types/billing";

export const PLAN_LABEL: Record<PlanTier, string> = {
    FREE: "Free",
    PRO: "Pro",
    GROWTH: "Growth",
};

export const formatLimit = (value: number | null) => (value === null ? "Unlimited" : value.toLocaleString("en-IN"));

export const formatDate = (iso: string | null | undefined) =>
    iso ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";

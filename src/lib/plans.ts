import type { PlanTier } from "@/types/billing";

export const PLAN_LABEL: Record<PlanTier, string> = {
    FREE: "Free",
    PRO: "Pro",
    GROWTH: "Growth",
};

export const formatLimit = (value: number | null) => (value === null ? "Unlimited" : value.toLocaleString("en-IN"));

export const formatDate = (iso: string | null | undefined) =>
    iso ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";

/**
 * The plans as shown on the public pricing page. Mirrors PLANS in the
 * backend (via-engage-be/lib/services/billing/plans.ts): change both together.
 * The signed-in billing page reads the live values from GET /billing/plans.
 */
export const PUBLIC_PLANS: {
    tier: PlanTier;
    priceInr: number;
    tagline: string;
    features: { label: string; included: boolean }[];
}[] = [
    {
        tier: "FREE",
        priceInr: 0,
        tagline: "For trying ezzzDM on your account.",
        features: [
            { label: "1,000 automation runs a month", included: true },
            { label: "Comment, DM and story reply triggers", included: true },
            { label: "15 Instagram posts a month", included: true },
            { label: "Schedule 2 days ahead, 3 waiting", included: true },
            { label: "1 Instagram account", included: true },
            { label: "3 live automations", included: true },
            { label: "Ask them to follow first", included: false },
            { label: "No “Sent via ezzzDM” line", included: false },
        ],
    },
    {
        tier: "PRO",
        priceInr: 199,
        tagline: "For creators whose posts get real traffic.",
        features: [
            { label: "25,000 automation runs a month", included: true },
            { label: "Comment, DM and story reply triggers", included: true },
            { label: "150 Instagram posts a month", included: true },
            { label: "Schedule 7 days ahead, 30 waiting", included: true },
            { label: "1 Instagram account", included: true },
            { label: "Unlimited live automations", included: true },
            { label: "Ask them to follow first", included: true },
            { label: "No “Sent via ezzzDM” line", included: true },
        ],
    },
    {
        tier: "GROWTH",
        priceInr: 499,
        tagline: "For brands and people running several accounts.",
        features: [
            { label: "Unlimited automation runs", included: true },
            { label: "Comment, DM and story reply triggers", included: true },
            { label: "Unlimited Instagram posts", included: true },
            { label: "Schedule 7 days ahead, unlimited waiting", included: true },
            { label: "3 Instagram accounts", included: true },
            { label: "Unlimited live automations", included: true },
            { label: "Ask them to follow first", included: true },
            { label: "No “Sent via ezzzDM” line", included: true },
        ],
    },
];

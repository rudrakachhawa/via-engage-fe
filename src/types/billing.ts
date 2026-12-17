export type PlanTier = "FREE" | "PRO" | "GROWTH";

export interface PlanLimits {
    /** Completed automation runs per month; null = unlimited. */
    runsPerMonth: number | null;
    igAccounts: number | null;
    activeAutomations: number | null;
    /** Posts published to Instagram from ezzzDM per month; null = unlimited. */
    postsPerMonth: number | null;
    /** How many days ahead a post can be scheduled; 0 = no scheduling. Missing on an older backend. */
    scheduleDaysAhead?: number;
    /** Scheduled posts waiting at the same time; null = unlimited. */
    scheduledPostsMax?: number | null;
    convertToFollower: boolean;
    branding: boolean;
    priceInr: number;
}

export interface Usage {
    runs: number;
    /** Runs not sent this month because the limit was reached. */
    blockedRuns: number;
    limit: number | null;
    /** Where runs actually stop (limit + 10%). */
    hardCap: number | null;
    periodStart: string;
    periodEnd: string;
    /** Posts this month (failed ones don't count) and the plan's limit; null = unlimited. */
    posts: { used: number; limit: number | null };
    /** Scheduled posts waiting now. Missing on an older backend. */
    scheduled?: { used: number; limit: number | null; daysAhead: number };
}

export interface MyBilling {
    plan: PlanTier;
    source: "MANUAL" | "COUPON" | "RAZORPAY" | null;
    /** When the paid plan ends; null for FREE or no end date. */
    periodEnd: string | null;
    limits: PlanLimits;
    usage: Usage;
}

export interface RedeemResult {
    success: boolean;
    plan: PlanTier;
    periodStart: string;
    periodEnd: string;
    durationMonths: number;
}

export type CouponStatus = "ACTIVE" | "INACTIVE" | "EXPIRED" | "EXHAUSTED";

export interface Coupon {
    id: string;
    code: string;
    plan: Exclude<PlanTier, "FREE">;
    durationMonths: number;
    maxRedemptions: number;
    redemptionCount: number;
    remaining: number;
    expiresAt: string | null;
    isActive: boolean;
    status: CouponStatus;
    note: string | null;
    createdAt: string;
    createdBy?: { email: string } | null;
}

export interface CouponRedemptionRow {
    redemptionId: string;
    redeemedAt: string;
    plan: PlanTier;
    periodStart: string;
    periodEnd: string;
    activeFromCoupon: boolean;
    user: {
        id: string;
        email: string;
        name: string | null;
        avatar: string | null;
        signedUpAt: string;
        currentPlan: PlanTier;
        instaAccounts: { igUserId: string; userName: string }[];
        runsThisMonth: number;
    };
}

export interface CouponDetail {
    coupon: Coupon;
    metrics: {
        redemptions: number;
        remaining: number;
        activeUsers: number;
        expiredUsers: number;
        usersWithInstagram: number;
        totalRunsThisMonth: number;
    };
    redemptionsByDay: { date: string; count: number }[];
    users: CouponRedemptionRow[];
}

export interface AdminOverview {
    users: number;
    plans: Record<PlanTier, number>;
    coupons: number;
    redemptions: number;
    runsThisMonth: number;
    blockedRunsThisMonth: number;
}

export interface AdminUser {
    id: string;
    email: string;
    name: string | null;
    avatar: string | null;
    role: "USER" | "ADMIN";
    createdAt: string;
    _count: { instaAccounts: number };
    plan: PlanTier;
    planSource: MyBilling["source"];
    planEndsAt: string | null;
    runsThisMonth: number;
    blockedRunsThisMonth: number;
}

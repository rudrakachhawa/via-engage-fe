import api from "@/lib/interceptor";
import type { MyBilling, PlanLimits, PlanTier, RedeemResult } from "@/types/billing";

export async function getMyBillingApi(): Promise<MyBilling> {
    const response = await api.get("/billing/me");
    return response.data;
}

export async function getPlansApi(): Promise<{ plans: Record<PlanTier, PlanLimits>; softBuffer: number }> {
    const response = await api.get("/billing/plans");
    return response.data;
}

export async function redeemCouponApi(code: string): Promise<RedeemResult> {
    const response = await api.post("/billing/redeem", { code });
    return response.data;
}

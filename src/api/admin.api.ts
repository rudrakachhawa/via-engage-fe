import api from "@/lib/interceptor";
import type { AdminOverview, AdminUser, Coupon, CouponDetail, PlanTier } from "@/types/billing";

export interface CreateCouponInput {
    code?: string;
    plan: Exclude<PlanTier, "FREE">;
    durationMonths: number;
    maxRedemptions: number;
    expiresAt?: string | null;
    note?: string;
}

export type UpdateCouponInput = Partial<Pick<Coupon, "isActive" | "maxRedemptions" | "expiresAt" | "note" | "plan" | "durationMonths">>;

export async function getAdminOverviewApi(): Promise<AdminOverview> {
    return (await api.get("/admin/overview")).data;
}

export async function getCouponsApi(): Promise<Coupon[]> {
    return (await api.get("/admin/coupons")).data.coupons;
}

export async function createCouponApi(input: CreateCouponInput): Promise<Coupon> {
    return (await api.post("/admin/coupons", input)).data.coupon;
}

export async function getCouponDetailApi(id: string): Promise<CouponDetail> {
    return (await api.get(`/admin/coupons/${id}`)).data;
}

export async function updateCouponApi(id: string, input: UpdateCouponInput): Promise<Coupon> {
    return (await api.patch(`/admin/coupons/${id}`, input)).data.coupon;
}

export async function searchUsersApi(q: string): Promise<AdminUser[]> {
    return (await api.get("/admin/users", { params: { q } })).data.users;
}

export async function setUserPlanApi(userId: string, plan: PlanTier, months?: number | null) {
    return (await api.patch(`/admin/users/${userId}/plan`, { plan, months })).data;
}

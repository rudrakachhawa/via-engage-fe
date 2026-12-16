"use client";
import { useQuery } from "@tanstack/react-query";
import { getAdminOverviewApi, getCouponDetailApi, getCouponsApi, searchUsersApi } from "@/api/admin.api";

export function useAdminOverview() {
    return useQuery({ queryKey: ["admin", "overview"], queryFn: getAdminOverviewApi });
}

export function useCoupons() {
    return useQuery({ queryKey: ["admin", "coupons"], queryFn: getCouponsApi });
}

export function useCouponDetail(id?: string) {
    return useQuery({
        queryKey: ["admin", "coupon", id],
        queryFn: () => getCouponDetailApi(id as string),
        enabled: Boolean(id),
    });
}

export function useAdminUsers(q: string) {
    return useQuery({ queryKey: ["admin", "users", q], queryFn: () => searchUsersApi(q) });
}

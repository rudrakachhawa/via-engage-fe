"use client";
import { useQuery } from "@tanstack/react-query";
import { getMyBillingApi, getPlansApi } from "@/api/billing.api";

/** The signed-in user's plan, limits and this month's runs. */
export function useMyBilling() {
    return useQuery({
        queryKey: ["billing"],
        queryFn: getMyBillingApi,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: true,
    });
}

export function usePlans() {
    return useQuery({
        queryKey: ["plans"],
        queryFn: getPlansApi,
        staleTime: 60 * 60 * 1000,
    });
}

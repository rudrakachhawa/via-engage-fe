"use client"
import { getAccountMetricsApi, userLoginApi } from '@/api/user';
import { useQuery } from '@tanstack/react-query';

/**
 * The signed-in user with their Instagram accounts.
 * Many components on a page read this; a short staleTime stops each page
 * change from calling /user/login again. Changes made in the app invalidate
 * the query explicitly, so they still show at once.
 */
export function useUserData() {
    return useQuery({
        queryKey: ['user'],
        queryFn: () => userLoginApi(),
        staleTime: 60 * 1000,
        refetchOnWindowFocus: true,
    });
}
/** Runs and followers gained per connected Instagram account and automation. */
export function useAccountMetrics(enabled = true) {
    return useQuery({
        queryKey: ["accountMetrics"],
        queryFn: getAccountMetricsApi,
        enabled,
        staleTime: 60 * 1000,
    });
}

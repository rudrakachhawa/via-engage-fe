"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { disconnectAppApi, getConnectedAppsApi } from "@/api/connect.api";

/** AI assistants and other apps connected to the account through OAuth. */
export function useConnectedApps() {
    return useQuery({
        queryKey: ["connectedApps"],
        queryFn: getConnectedAppsApi,
        staleTime: 30 * 1000,
    });
}

export function useDisconnectApp() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: disconnectAppApi,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["connectedApps"] }),
    });
}

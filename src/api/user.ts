import api from "@/lib/interceptor";
import type { User } from "@/types/api";

/**
 * Calls the /user/login endpoint of the backend.
 * Expects a Bearer token in the Authorization header.
 * With refreshInstagram, the backend re-fetches every connected Instagram
 * profile (their picture URLs expire); without it, only ones not synced lately.
 * @returns Promise with backend response data
 */
export async function userLoginApi(
    options: { refreshInstagram?: boolean } = {}
): Promise<User> {
    const response = await api.post("/user/login", options.refreshInstagram ? { refreshInstagram: true } : {});
    return response.data?.user;
}

export async function removeIgAccountApi(
    igUserId: string
): Promise<{ success: boolean; updatedAutomations: number; message: string }> {
    const response = await api.delete(`/user/insta-account/${igUserId}`);
    return response.data;
}

"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    createPostApi,
    deletePostApi,
    getPostApi,
    getPostsApi,
    publishNowApi,
    retryPostApi,
    updateScheduledPostApi,
    type NewPost,
} from "@/api/posts.api";
import { isPostInProgress, type Post } from "@/types/posts";

// While a post is being published its status is checked this often.
const IN_PROGRESS_POLL_MS = 4000;
// Scheduled posts are checked this often, so the page shows when one starts.
const SCHEDULED_POLL_MS = 30 * 1000;

function pollInterval(posts: Post[] | undefined) {
    if (posts?.some(isPostInProgress)) return IN_PROGRESS_POLL_MS;
    if (posts?.some((post) => post.status === "SCHEDULED")) return SCHEDULED_POLL_MS;
    return false;
}

export function usePosts() {
    return useQuery({
        queryKey: ["posts"],
        queryFn: () => getPostsApi(),
        staleTime: 30 * 1000,
        refetchInterval: (query) => pollInterval(query.state.data),
    });
}

export function usePost(id: string | undefined) {
    return useQuery({
        queryKey: ["posts", id],
        queryFn: () => getPostApi(id!),
        enabled: Boolean(id),
        refetchInterval: (query) => pollInterval(query.state.data ? [query.state.data] : undefined),
    });
}

function useRefreshPosts() {
    const queryClient = useQueryClient();
    return (post?: Post) => {
        if (post) queryClient.setQueryData(["posts", post.id], post);
        queryClient.invalidateQueries({ queryKey: ["posts"] });
        // The monthly post count on the billing page.
        queryClient.invalidateQueries({ queryKey: ["billing"] });
    };
}

export function useCreatePost(onProgress?: (fraction: number) => void) {
    const refresh = useRefreshPosts();
    return useMutation({
        mutationFn: (post: NewPost) => createPostApi(post, onProgress),
        onSuccess: (post) => refresh(post),
    });
}

export function useRetryPost() {
    const refresh = useRefreshPosts();
    return useMutation({
        mutationFn: (id: string) => retryPostApi(id),
        onSuccess: (post) => refresh(post),
    });
}

export function useDeletePost() {
    const refresh = useRefreshPosts();
    return useMutation({
        mutationFn: (id: string) => deletePostApi(id),
        onSuccess: () => refresh(),
    });
}

export function useUpdateScheduledPost() {
    const refresh = useRefreshPosts();
    return useMutation({
        mutationFn: ({ id, ...changes }: { id: string; scheduledFor?: Date; caption?: string }) =>
            updateScheduledPostApi(id, changes),
        onSuccess: (post) => refresh(post),
    });
}

export function usePublishNow() {
    const refresh = useRefreshPosts();
    return useMutation({
        mutationFn: (id: string) => publishNowApi(id),
        onSuccess: (post) => refresh(post),
    });
}

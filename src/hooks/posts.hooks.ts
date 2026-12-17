"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPostApi, deletePostApi, getPostApi, getPostsApi, retryPostApi, type NewPost } from "@/api/posts.api";
import { isPostInProgress, type Post } from "@/types/posts";

// While a post is being published its status is checked this often.
const IN_PROGRESS_POLL_MS = 4000;

export function usePosts() {
    return useQuery({
        queryKey: ["posts"],
        queryFn: () => getPostsApi(),
        staleTime: 30 * 1000,
        refetchInterval: (query) =>
            query.state.data?.some(isPostInProgress) ? IN_PROGRESS_POLL_MS : false,
    });
}

export function usePost(id: string | undefined) {
    return useQuery({
        queryKey: ["posts", id],
        queryFn: () => getPostApi(id!),
        enabled: Boolean(id),
        refetchInterval: (query) =>
            query.state.data && isPostInProgress(query.state.data) ? IN_PROGRESS_POLL_MS : false,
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

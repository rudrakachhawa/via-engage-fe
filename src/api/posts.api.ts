import api from "@/lib/interceptor";
import type { Post, PostType } from "@/types/posts";

export interface NewPost {
    igUserId: string;
    type: PostType;
    caption: string;
    shareToFeed: boolean;
    /** JPEG images and MP4/MOV videos, in post order. */
    files: File[];
    /** Small JPEG for the post list. */
    thumbnail?: Blob | null;
    /** Publish at this time instead of right away. */
    scheduledFor?: Date | null;
}

/** Uploads the media and queues the post for publishing. onProgress gets 0–1. */
export async function createPostApi(post: NewPost, onProgress?: (fraction: number) => void): Promise<Post> {
    const form = new FormData();
    form.append("type", post.type);
    form.append("caption", post.caption);
    form.append("shareToFeed", String(post.shareToFeed));
    for (const file of post.files) form.append("files", file, file.name);
    if (post.thumbnail) form.append("thumbnail", post.thumbnail, "thumbnail.jpg");

    // igUserId in the query string: the server checks the account and quota before the upload.
    const response = await api.post("/posts", form, {
        params: {
            igUserId: post.igUserId,
            ...(post.scheduledFor ? { scheduledFor: post.scheduledFor.toISOString() } : {}),
        },
        onUploadProgress: (event) => {
            if (onProgress && event.total) onProgress(event.loaded / event.total);
        },
    });
    return response.data.post;
}

export async function getPostsApi(igUserId?: string): Promise<Post[]> {
    const response = await api.get("/posts", { params: igUserId ? { igUserId } : {} });
    return response.data.posts;
}

export async function getPostApi(id: string): Promise<Post> {
    const response = await api.get(`/posts/${id}`);
    return response.data.post;
}

export async function retryPostApi(id: string): Promise<Post> {
    const response = await api.post(`/posts/${id}/retry`);
    return response.data.post;
}

export async function deletePostApi(id: string): Promise<void> {
    await api.delete(`/posts/${id}`);
}

/** Change a scheduled post's time or caption. */
export async function updateScheduledPostApi(
    id: string,
    changes: { scheduledFor?: Date; caption?: string }
): Promise<Post> {
    const response = await api.patch(`/posts/${id}`, {
        ...(changes.scheduledFor ? { scheduledFor: changes.scheduledFor.toISOString() } : {}),
        ...(changes.caption !== undefined ? { caption: changes.caption } : {}),
    });
    return response.data.post;
}

/** Publish a scheduled post right away. */
export async function publishNowApi(id: string): Promise<Post> {
    const response = await api.post(`/posts/${id}/publish-now`);
    return response.data.post;
}

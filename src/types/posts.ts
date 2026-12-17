export type PostType = "IMAGE" | "CAROUSEL" | "REEL";
export type PostStatus = "SCHEDULED" | "PENDING" | "PROCESSING" | "PUBLISHED" | "FAILED";

/** A post published to Instagram from ezzzDM, as the /posts API returns it. */
export interface Post {
    id: string;
    igUserId: string;
    type: PostType;
    caption: string | null;
    itemCount: number;
    hasVideo: boolean;
    shareToFeed: boolean;
    status: PostStatus;
    /** Link to the post on Instagram, once published. */
    permalink: string | null;
    /** Why publishing failed, written for the user. */
    error: string | null;
    thumbnailUrl: string | null;
    /** When a scheduled post publishes (also set on scheduled posts that already did). */
    scheduledFor: string | null;
    createdAt: string;
    publishedAt: string | null;
}

export const isPostInProgress = (post: Pick<Post, "status">) =>
    post.status === "PENDING" || post.status === "PROCESSING";

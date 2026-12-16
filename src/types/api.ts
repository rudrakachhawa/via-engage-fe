import type { AutomationBuilderState } from "@/context/automation-builder-context";

/** An Instagram professional account linked to a user. */
export interface InstaAccount {
    igUserId: string;
    userName?: string;
    name?: string;
    avatar?: string;
    scope?: string;
    userId?: string;
}

/** The signed-in user, as POST /user/login returns it. */
export interface User {
    id: string;
    email: string;
    name?: string | null;
    avatar?: string | null;
    firebaseUuid: string;
    role?: "USER" | "ADMIN";
    createdAt: string;
    updatedAt: string;
    instaAccounts?: InstaAccount[];
}

/**
 * An automation from the API. The list endpoint returns only some fields,
 * so every field except id is optional.
 */
export type Automation = Partial<Omit<AutomationBuilderState, "id">> & {
    id: string;
    _count?: { events: number };
};

/** PUT /automation/:id and PATCH /automation/:id/toggle. */
export interface AutomationMutationResponse {
    automation: Automation;
    message?: string;
}

/** A post, reel or story from GET /media. */
export interface MediaItem {
    id: string;
    type: string;
    thumbnailUrl: string | null;
    mediaUrl?: string | null;
    permalink: string | null;
    caption: string | null;
    timestamp: string;
}

/** The fields an automation stores about the media it watches. */
export interface MediaSelection {
    targetContentId: string;
    targetContentType: string;
    targetContentUrl: string | null;
    targetThumbnailUrl: string | null;
}

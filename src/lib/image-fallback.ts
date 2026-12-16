import type { SyntheticEvent } from "react";

export const ACCOUNT_AVATAR_FALLBACK = "/brand/owl.png";

/**
 * onError handler that swaps a broken image for a fallback, once.
 * Instagram profile picture URLs expire; the backend refreshes them, and this
 * covers the gap until it does.
 */
export function fallbackImage(fallback: string = ACCOUNT_AVATAR_FALLBACK) {
    return (event: SyntheticEvent<HTMLImageElement>) => {
        const img = event.currentTarget;
        if (img.dataset.fallback) return; // the fallback failed too: stop
        img.dataset.fallback = "1";
        img.src = fallback;
    };
}

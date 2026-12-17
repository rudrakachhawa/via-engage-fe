/**
 * Where to go after signing in: the ?next= path of the current URL when it
 * is a path on this site, otherwise the dashboard. "//host" and absolute
 * URLs are refused, so the parameter can't send anyone to another site.
 */
export function nextPathAfterLogin(fallback = "/dashboard"): string {
    if (typeof window === "undefined") return fallback;
    const next = new URLSearchParams(window.location.search).get("next");
    if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
    return next;
}

/** The login URL that comes back to the current page afterwards. */
export function loginUrlReturningHere(): string {
    if (typeof window === "undefined") return "/login";
    return `/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`;
}

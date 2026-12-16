/** The { error, code, ... } body the backend sends with a failed request. */
export interface ApiErrorBody {
    error?: string;
    message?: string;
    code?: string;
    feature?: string;
    missingFields?: string[];
    [key: string]: unknown;
}

export function getApiError(err: unknown): ApiErrorBody | null {
    const data = (err as { response?: { data?: unknown } } | null)?.response?.data;
    return data && typeof data === "object" ? (data as ApiErrorBody) : null;
}

/** The message, when the request was refused because of the user's plan. */
export function getPlanLimitMessage(err: unknown): string | null {
    const body = getApiError(err);
    return body?.code === "PLAN_LIMIT" ? body.error ?? "Your plan doesn't include this." : null;
}

export function getErrorMessage(err: unknown, fallback = "Something went wrong. Please try again."): string {
    const body = getApiError(err);
    return body?.error ?? body?.message ?? fallback;
}

import api from "@/lib/interceptor";

/** A permission an app asks for, in plain language. */
export interface ScopeInfo {
    scope: string;
    description: string;
}

/** A pending request from an app (an AI assistant) to access the account. */
export interface AuthorizationRequest {
    requestId: string;
    client: { name: string; clientUri: string | null; logoUri: string | null };
    scopes: ScopeInfo[];
    /** Where the browser goes back to after the decision. */
    redirectHost: string;
    expiresAt: string;
}

export interface ConnectedApp {
    grantId: string;
    clientName: string;
    clientUri: string | null;
    logoUri: string | null;
    scopes: ScopeInfo[];
    connectedAt: string;
    lastUsedAt: string | null;
}

export async function getAuthorizationRequestApi(requestId: string): Promise<AuthorizationRequest> {
    const response = await api.get(`/oauth/authorize/request/${encodeURIComponent(requestId)}`);
    return response.data;
}

/** Allow or deny; returns the URL to send the browser to. */
export async function decideAuthorizationApi(requestId: string, approve: boolean): Promise<string> {
    const response = await api.post("/oauth/authorize/decision", { request_id: requestId, approve });
    return response.data.redirect_url;
}

export async function getConnectedAppsApi(): Promise<ConnectedApp[]> {
    const response = await api.get("/user/connected-apps");
    return response.data?.apps ?? [];
}

export async function disconnectAppApi(grantId: string): Promise<void> {
    await api.delete(`/user/connected-apps/${encodeURIComponent(grantId)}`);
}

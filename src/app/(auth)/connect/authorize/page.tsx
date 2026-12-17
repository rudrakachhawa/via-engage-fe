"use client";

import { Check, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";

import { decideAuthorizationApi, getAuthorizationRequestApi } from "@/api/connect.api";
import { AuthFooter } from "@/components/auth/auth-footer";
import { AuthHeader } from "@/components/auth/auth-header";
import { Button } from "@/components/ui/button";
import { useUserData } from "@/hooks/user.hooks";
import { getApiError, getErrorMessage } from "@/lib/api-error";
import { fallbackImage } from "@/lib/image-fallback";
import { loginUrlReturningHere } from "@/lib/next-path";
import { useUserState } from "@/store/hooks";

/*
 * Consent page of the OAuth flow behind the MCP connector. An AI assistant
 * sends the user here (through /oauth/authorize on the API) with a
 * request_id; the user allows or denies, and the API returns the address to
 * send the browser back to.
 */

export default function AuthorizePage() {
    return (
        <div className="grid min-h-screen grid-rows-[auto_1fr] lg:grid-rows-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <AuthHeader />

            <main className="flex flex-col items-center justify-center px-5 py-12 md:px-10">
                <div className="w-full max-w-[440px]">
                    <Suspense fallback={<LoadingState />}>
                        <Consent />
                    </Suspense>
                    <AuthFooter />
                </div>
            </main>
        </div>
    );
}

function Consent() {
    const router = useRouter();
    const requestId = useSearchParams().get("request_id") ?? "";
    const { id: userId, email } = useUserState();
    const signedIn = Boolean(userId);

    // Not signed in: sign in first, then come back here with the same request_id.
    useEffect(() => {
        if (!signedIn) router.replace(loginUrlReturningHere());
    }, [signedIn, router]);

    const request = useQuery({
        queryKey: ["authorizationRequest", requestId],
        queryFn: () => getAuthorizationRequestApi(requestId),
        enabled: signedIn && Boolean(requestId),
        retry: false,
        refetchOnWindowFocus: false,
        staleTime: Infinity,
    });
    const { data: user } = useUserData();

    const [leaving, setLeaving] = useState<"allow" | "deny" | null>(null);
    const decision = useMutation({
        mutationFn: (approve: boolean) => decideAuthorizationApi(requestId, approve),
        onSuccess: (redirectUrl) => window.location.assign(redirectUrl),
        onError: () => setLeaving(null),
    });

    const decide = (approve: boolean) => {
        setLeaving(approve ? "allow" : "deny");
        decision.mutate(approve);
    };

    if (!signedIn) return <LoadingState />;
    if (!requestId) {
        return (
            <ProblemState
                title="Nothing to approve"
                message="This page opens when an AI assistant asks to connect to your EzzzDM account. Start connecting from your assistant."
            />
        );
    }
    if (request.isPending) return <LoadingState />;
    if (request.isError) {
        const code = getApiError(request.error)?.code;
        return (
            <ProblemState
                title={code === "REQUEST_EXPIRED" ? "This request has expired" : "This request isn't valid"}
                message={getErrorMessage(
                    request.error,
                    "We couldn't load this connection request. Start connecting again from your assistant."
                )}
            />
        );
    }

    const { client, scopes, redirectHost } = request.data;
    const accounts = user?.instaAccounts ?? [];
    const busy = decision.isPending || (decision.isSuccess && leaving !== null);

    return (
        <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-rail font-display text-xl font-bold text-white">
                {client.name.trim().charAt(0).toUpperCase() || "?"}
            </div>

            <h1 className="mt-6 font-display text-[1.75rem] font-bold leading-tight tracking-[-0.03em]">
                <span className="break-words">{client.name}</span> wants to access your EzzzDM account
            </h1>
            {email && (
                <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                    Signed in as <span className="font-medium text-ink">{email}</span>
                </p>
            )}

            <section className="mt-8">
                <h2 className="text-sm font-semibold">It will be able to</h2>
                <ul className="mt-3 flex flex-col gap-2.5">
                    {scopes.map((scope) => (
                        <li key={scope.scope} className="flex items-start gap-3 text-[15px] leading-6">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden />
                            <span>{scope.description}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mt-7">
                <h2 className="text-sm font-semibold">On these Instagram accounts</h2>
                {accounts.length === 0 ? (
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        No Instagram account is connected yet. You can connect one later in EzzzDM.
                    </p>
                ) : (
                    <ul className="mt-3 flex flex-wrap gap-2">
                        {accounts.map((account) => (
                            <li
                                key={account.igUserId}
                                className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-sm font-medium"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={account.avatar || "/brand/owl.png"}
                                    onError={fallbackImage()}
                                    alt=""
                                    className="h-6 w-6 rounded-full object-cover"
                                />
                                @{account.userName}
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <div className="mt-7 flex items-start gap-3 rounded-[12px] border border-border bg-paper p-4 text-sm leading-6 text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden />
                <p>
                    Only allow apps you trust. After you choose, you&apos;ll go back to{" "}
                    <span className="break-all font-medium text-ink">{redirectHost}</span>. You can disconnect it
                    any time under{" "}
                    <Link href="/ig-accounts" className="font-medium text-ink underline underline-offset-4">
                        Instagram accounts
                    </Link>
                    .
                </p>
            </div>

            {decision.isError && (
                <p role="alert" className="mt-4 text-sm font-medium text-danger">
                    {getErrorMessage(decision.error)}
                </p>
            )}

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
                <Button variant="secondary" size="lg" className="sm:flex-1" disabled={busy} onClick={() => decide(false)}>
                    {busy && leaving === "deny" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                    Deny
                </Button>
                <Button size="lg" className="sm:flex-1" disabled={busy} onClick={() => decide(true)}>
                    {busy && leaving === "allow" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                    Allow
                </Button>
            </div>
        </div>
    );
}

function LoadingState() {
    return (
        <div className="flex items-center gap-3 text-[15px] text-muted-foreground" role="status">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Loading…
        </div>
    );
}

function ProblemState({ title, message }: { title: string; message: string }) {
    return (
        <div>
            <h1 className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.03em]">{title}</h1>
            <p className="mt-2 text-[15px] leading-6 text-muted-foreground">{message}</p>
            <Link
                href="/dashboard"
                className="mt-6 inline-flex text-sm font-semibold text-ink underline underline-offset-4"
            >
                Go to your dashboard
            </Link>
        </div>
    );
}

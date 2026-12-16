"use client";

import { GoogleAuthButton } from "./google-auth-button";

export function AuthCard() {
    return (
        <div>
            <h1 className="font-display text-[2rem] font-bold leading-tight tracking-[-0.03em]">
                Sign in to ezzzDM
            </h1>

            <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                Use your Google account. If you&apos;re new, this creates your workspace.
            </p>

            <div className="mt-8">
                <GoogleAuthButton />
            </div>

            <p className="mt-6 text-sm leading-6 text-muted-foreground">
                After signing in you&apos;ll connect an Instagram professional account
                through Instagram&apos;s own login.
            </p>
        </div>
    );
}

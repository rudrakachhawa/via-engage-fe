"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";

import { userLoginApi } from "@/api/user";
import { GoogleIcon } from "@/components/icons/google-icon";
import { Button } from "@/components/ui/button";
import {
    auth,
    googleProvider,
} from "@/lib/firebase";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slices/userSlice";

import { signInWithPopup } from "firebase/auth";
import { setItemInStorage } from "@/utils/localStorageUtility";
import { nextPathAfterLogin } from "@/lib/next-path";

interface GoogleAuthButtonProps {
    className?: string;
}

export function GoogleAuthButton({
    className,
}: GoogleAuthButtonProps) {
    const dispatch = useAppDispatch();

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    const handleLogin = async () => {
        try {
            setLoading(true);
            setError(null);

            const result =
                await signInWithPopup(
                    auth,
                    googleProvider
                );

            const token =
                await result.user.getIdToken();

            setItemInStorage('accessToken', token)

            // Signing in refreshes the connected Instagram profiles.
            const response =
                await userLoginApi({ refreshInstagram: true });

            dispatch(setUser(response));
            // Back to the page that sent the user here (?next=), or the dashboard.
            if (typeof window !== "undefined") {
                window.location.replace(nextPathAfterLogin());
            }

        } catch (err) {
            console.log(err);
            const code = (err as { code?: string })?.code;
            if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
                setError("We couldn't sign you in. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
        <Button
            size="lg"
            variant="secondary"
            disabled={loading}
            onClick={handleLogin}
            className={`w-full ${className || ""}`}
        >
            {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            ) : (
                <GoogleIcon />
            )}

            {loading
                ? "Signing in…"
                : "Continue with Google"}
        </Button>
        {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-danger">
                {error}
            </p>
        )}
        </>
    );
}

"use client";

import { Loader2 } from "lucide-react";
import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { Button, type ButtonProps } from "@/components/ui/button";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import {
    INSTAGRAM_AUTH_URL,
    INSTAGRAM_OAUTH_CHANNEL,
    INSTAGRAM_OAUTH_SUCCESS,
} from "@/constants";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slices/userSlice";

// How long we keep listening for the popup's success message.
const OAUTH_LISTEN_TIMEOUT_MS = 10 * 60 * 1000;

export function InstagramAuthButton({
    buttonText = 'Connect Instagram',
    variant = 'primary',
    className,
}: {
    buttonText?: string;
    variant?: ButtonProps['variant'];
    className?: string;
}) {
    const router = useRouter();

    const dispatch = useAppDispatch();

    const queryClient = useQueryClient();

    const popupRef = useRef<Window | null>(null);

    const cleanupRef = useRef<(() => void) | null>(null);

    const [loading, setLoading] = useState(false);

    // Drop any listeners still attached when the button unmounts.
    useEffect(() => () => cleanupRef.current?.(), []);

    const refreshUser = useCallback(() => {
        return queryClient.invalidateQueries({ queryKey: ["user"] });
    }, [queryClient]);

    const handleConnectInstagram = useCallback(() => {
        if (
            popupRef.current &&
            !popupRef.current.closed
        ) {
            popupRef.current.focus();
            return;
        }

        // A previous attempt may still be listening.
        cleanupRef.current?.();

        setLoading(true);

        const popup = window.open(
            "",
            "popup",
            "width=600,height=800"
        );

        if (!popup) {
            setLoading(false);
            return;
        }

        popupRef.current = popup;

        popup.location.href = INSTAGRAM_AUTH_URL;

        // Instagram sends a Cross-Origin-Opener-Policy header, so once the popup
        // visits instagram.com it loses window.opener and popup.closed reads true
        // here even while it is still open. The success message therefore comes
        // over a BroadcastChannel (postMessage is kept for browsers without COOP),
        // and the user query is refetched whenever focus returns to this tab.
        const channel =
            typeof BroadcastChannel !== "undefined"
                ? new BroadcastChannel(INSTAGRAM_OAUTH_CHANNEL)
                : null;

        function cleanup() {
            window.removeEventListener("message", handleWindowMessage);
            window.removeEventListener("focus", handleFocus);
            channel?.close();
            clearInterval(windowClosedInterval);
            clearTimeout(listenTimeout);
            if (cleanupRef.current === cleanup) {
                cleanupRef.current = null;
            }
        }

        function handleSuccess(data: unknown) {
            if (
                !data ||
                typeof data !== "object" ||
                (data as { type?: unknown }).type !== INSTAGRAM_OAUTH_SUCCESS
            ) {
                return;
            }

            cleanup();

            const payload = (data as { payload?: unknown }).payload;
            if (payload && typeof payload === "object") {
                dispatch(setUser(payload));
            }

            // The payload's instaAccounts list was read before the new account
            // was saved, so always refetch the user to pick it up.
            refreshUser();

            if (popupRef.current && !popupRef.current.closed) {
                popupRef.current.close();
            }

            popupRef.current = null;
            setLoading(false);

            router.replace("/dashboard");
        }

        function handleWindowMessage(event: MessageEvent) {
            if (event.origin !== window.location.origin) {
                return;
            }
            handleSuccess(event.data);
        }

        function handleChannelMessage(event: MessageEvent) {
            handleSuccess(event.data);
        }

        // Fallback for when no message can reach this tab (for example local
        // dev, where Instagram redirects the popup to the production site).
        function handleFocus() {
            refreshUser();
        }

        window.addEventListener("message", handleWindowMessage);
        window.addEventListener("focus", handleFocus);
        if (channel) {
            channel.onmessage = handleChannelMessage;
        }

        // Stop the spinner once the popup reports closed. Keep listening for
        // the success message, since with COOP "closed" can be reported early.
        const windowClosedInterval = setInterval(() => {
            if (!popupRef.current || popupRef.current.closed) {
                clearInterval(windowClosedInterval);
                popupRef.current = null;
                setLoading(false);
                refreshUser();
            }
        }, 500);

        const listenTimeout = setTimeout(cleanup, OAUTH_LISTEN_TIMEOUT_MS);

        cleanupRef.current = cleanup;
    }, [router, dispatch, refreshUser]);

    return (
        <Button
            onClick={handleConnectInstagram}
            disabled={loading}
            variant={variant}
            className={className}
        >
            {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
                <InstagramIcon className="h-[18px] w-[18px]" />
            )}

            {loading
                ? "Waiting for Instagram…"
                : buttonText}
        </Button>
    );
}

"use client";

import { useEffect } from "react";
import { getPlanLimitMessage } from "@/lib/api-error";
import { useMutation } from "@tanstack/react-query";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import { createInstaAccessTokenApi } from "@/api/oauth";
import {
  INSTAGRAM_OAUTH_CHANNEL,
  INSTAGRAM_OAUTH_SUCCESS,
} from "@/constants";
import { InstagramIcon } from "@/components/icons/instagram-icon";

export default function OauthConnectingPage() {
  const params =
    typeof window !== "undefined"
      ? new URLSearchParams(
        window.location.search
      )
      : null;

  const code = params?.get("code");

  const { mutate, status, error } = useMutation({
    mutationFn: createInstaAccessTokenApi,

    onSuccess: (response) => {
      const message = {
        type: INSTAGRAM_OAUTH_SUCCESS,
        payload: response,
      };

      // Instagram's COOP header usually nulls window.opener, so tell the
      // opener tab over a same-origin BroadcastChannel as well.
      if (typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel(INSTAGRAM_OAUTH_CHANNEL);
        channel.postMessage(message);
        channel.close();
      }

      if (window.opener) {
        window.opener.postMessage(message, window.location.origin);
      }

      setTimeout(() => {
        window.close();
      }, 1500);
    },

    onError: () => {
      setTimeout(() => {
        window.close();
      }, 5000);
    },
  });

  useEffect(() => {
    if (code) {
      mutate(code);
    } else {
      setTimeout(() => {
        window.close();
      }, 5000);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const isLoading =
    status === "pending";

  const isSuccess =
    status === "success";

  const isError =
    status === "error" || !code;

  return (
    <main className="flex min-h-screen items-center justify-center bg-rail px-6 py-10 text-white">
      <div className="w-full max-w-sm text-center" role="status" aria-live="polite">
        <div className="relative mx-auto h-20 w-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/owl-light.png" alt="" width={80} height={80} />
          <span
            className={`absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full ring-4 ring-rail ${
              isError ? "bg-danger text-white" : isSuccess ? "bg-success text-white" : "bg-accent text-ink"
            }`}
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {isSuccess && <CheckCircle2 className="h-4 w-4" aria-hidden />}
            {isError && <AlertCircle className="h-4 w-4" aria-hidden />}
          </span>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-rail-text">
          <InstagramIcon className="h-4 w-4" />
          Instagram connection
        </p>

        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em]">
          {isLoading && "Connecting your account"}
          {isSuccess && "Instagram connected"}
          {isError && "Connection failed"}
        </h1>

        <p className="mt-3 text-[15px] leading-7 text-rail-text">
          {isLoading && "Finishing the link with Instagram. This takes a few seconds."}
          {isSuccess && "You're all set. This window closes by itself and your dashboard updates."}
          {isError &&
            (getPlanLimitMessage(error)
              ? `${getPlanLimitMessage(error)} Upgrade on the Plan & billing page to connect more accounts. This window will close.`
              : "Something went wrong while connecting your Instagram account. This window will close; please try connecting again.")}
        </p>
      </div>
    </main>
  );
}

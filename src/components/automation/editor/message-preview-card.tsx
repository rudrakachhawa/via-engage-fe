"use client";

import { ImageIcon } from "lucide-react";
import React from "react";

import { useAutomationBuilder } from "@/hooks/use-automation-builder";


/* Sample follower shown in the preview. */
const SAMPLE_FOLLOWER = { name: "Alex", username: "alex" };

// --- UI atoms ---

const PhoneFrame: React.FC<{ children: React.ReactNode; label: string }> = ({ children, label }) => (
  <figure className="overflow-hidden rounded-[28px] border-[6px] border-ink bg-white shadow-[var(--shadow-md)]">
    <figcaption className="sr-only">{label}</figcaption>
    {children}
  </figure>
);

const Divider: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center gap-3" aria-hidden>
    <span className="h-px flex-1 bg-border-strong" />
    <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-ink">{text}</span>
    <span className="h-px flex-1 bg-border-strong" />
  </div>
);

const Avatar: React.FC<{ src?: string | null; letter: string; size?: "sm" | "md" }> = ({ src, letter, size = "sm" }) => {
  const cls = size === "md" ? "h-9 w-9" : "h-7 w-7";
  // An expired Instagram picture URL shows the letter badge instead of a broken image.
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
  if (src && src !== failedSrc) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" onError={() => setFailedSrc(src)} className={`${cls} shrink-0 rounded-full object-cover`} />;
  }
  return (
    <span className={`${cls} flex shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-ink`}>
      {letter}
    </span>
  );
};

const IGHeader: React.FC<{ avatar?: string | null; username: string }> = ({ avatar, username }) => (
  <div className="flex items-center gap-2.5 border-b border-neutral-200 px-3.5 py-2.5">
    <Avatar src={avatar} letter={username.charAt(0).toUpperCase()} size="md" />
    <div className="min-w-0">
      <p className="truncate text-[13px] font-semibold text-black">{username}</p>
      <p className="text-[11px] text-neutral-500">Instagram DM</p>
    </div>
  </div>
);

const IncomingBubble: React.FC<{ avatar?: string | null; username: string; children: React.ReactNode }> = ({ avatar, username, children }) => (
  <div className="flex items-end gap-2">
    <Avatar src={avatar} letter={username.charAt(0).toUpperCase()} />
    <div className="max-w-[250px] rounded-[18px] rounded-bl-[4px] bg-neutral-100 px-3.5 py-2.5 text-[13px] leading-5 text-black">
      {children}
    </div>
  </div>
);

const OutgoingBubble: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex justify-end">
    <div className="max-w-[220px] rounded-[18px] rounded-br-[4px] bg-[#3797f0] px-3.5 py-2.5 text-[13px] leading-5 text-white">
      {children}
    </div>
  </div>
);

const BubbleButton: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="mt-2.5 flex min-h-8 items-center justify-center rounded-[10px] bg-white px-3 py-1.5 text-center text-[13px] font-semibold text-black">
    {children}
  </span>
);

const MediaThumb: React.FC<{ src?: string | null; className: string }> = ({ src, className }) =>
  src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className={`${className} object-cover`} />
  ) : (
    <div className={`${className} flex flex-col items-center justify-center gap-1 bg-neutral-100 text-neutral-400`}>
      <ImageIcon className="h-6 w-6" aria-hidden />
      <span className="text-[11px]">No media selected</span>
    </div>
  );

// --- Main preview card ---

export function MessagePreviewCard() {
  const { state } = useAutomationBuilder();

  const mediaPreview =
    state.targetThumbnailUrl || state.targetContentUrl;
  const avatar = state.instaAccount?.avatar || null;
  const username =
    state.instaAccount?.userName || "your_account";
  const triggerMessage =
    state.keywords?.[0] ??
    (state.triggerType === "STORY_REPLY" ? "link please" : "price?");

  const responseMessage = React.useMemo(
    () =>
      state.responseFlow?.[0]?.attachment?.payload?.text
        ?.replaceAll("{first_name}", SAMPLE_FOLLOWER.name)
        ?.replaceAll("{username}", `@${SAMPLE_FOLLOWER.username}`) || "",
    [state.responseFlow]
  );

  const responseButtons =
    state.responseFlow?.[0]?.attachment?.payload?.buttons || [];

  const responseBubble = (
    <IncomingBubble avatar={avatar} username={username}>
      <span className="whitespace-pre-wrap">
        {responseMessage || <span className="text-neutral-400">Your main message appears here</span>}
      </span>
      {responseButtons.map((button, index) =>
        button?.title ? <BubbleButton key={index}>{button.title}</BubbleButton> : null
      )}
    </IncomingBubble>
  );

  return (
    <section className="rounded-[16px] border border-border bg-paper-sunken/60 p-4 md:p-5" aria-label="Live preview">
      <div className="mb-4 flex items-center justify-between gap-3 px-1">
        <div>
          <h2 className="text-[15px] font-semibold">Live preview</h2>
          <p className="text-xs text-muted-foreground">What @{SAMPLE_FOLLOWER.username} sees on Instagram</p>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          Updates as you type
        </span>
      </div>

      <div className="mx-auto flex max-w-[340px] flex-col gap-5">
        {!state.triggerType && (
          <div className="rounded-[14px] border border-dashed border-border-strong bg-card px-5 py-10 text-center text-sm leading-6 text-muted-foreground">
            Pick a trigger in step 2 to see the conversation.
          </div>
        )}

        {/* COMMENT */}
        {state.triggerType === "COMMENT" && (
          <>
            <PhoneFrame label="The comment and your public reply">
              <div className="flex items-center gap-2.5 border-b border-neutral-200 px-3.5 py-2.5">
                <Avatar src={avatar} letter={username.charAt(0).toUpperCase()} size="md" />
                <p className="truncate text-[13px] font-semibold text-black">{username}</p>
              </div>
              <MediaThumb src={mediaPreview} className="h-44 w-full" />
              <div className="flex flex-col gap-3 p-3.5 text-[13px] leading-5 text-black">
                <div className="flex gap-2.5">
                  <Avatar letter="A" />
                  <p>
                    <span className="font-semibold">{SAMPLE_FOLLOWER.username}</span>{" "}
                    <span className="rounded bg-[#ffe9b0] px-0.5">{triggerMessage}</span>
                  </p>
                </div>
                <div className="ml-9 flex gap-2.5">
                  <Avatar src={avatar} letter={username.charAt(0).toUpperCase()} />
                  <p>
                    <span className="font-semibold">{username}</span>{" "}
                    {state.commentReplies?.[0] || "Check your DMs 👀"}
                  </p>
                </div>
              </div>
            </PhoneFrame>

            <Divider text="DM sent automatically" />

            <PhoneFrame label="Welcome message">
              <IGHeader avatar={avatar} username={username} />
              <div className="flex flex-col gap-3 bg-white p-3.5">
                {state.conversationStarter?.message && (
                  <IncomingBubble avatar={avatar} username={username}>
                    <span className="whitespace-pre-wrap">{state.conversationStarter.message}</span>
                    {state.conversationStarter.buttonText && (
                      <BubbleButton>{state.conversationStarter.buttonText}</BubbleButton>
                    )}
                  </IncomingBubble>
                )}
                {state.conversationStarter?.buttonText && (
                  <OutgoingBubble>{state.conversationStarter.buttonText}</OutgoingBubble>
                )}
                {state.convertToFollower && state.convertToFollowerMessage && (
                  <IncomingBubble avatar={avatar} username={username}>
                    <span className="whitespace-pre-wrap">{state.convertToFollowerMessage.message}</span>
                    {Array.isArray(state.convertToFollowerMessage.buttons) &&
                      state.convertToFollowerMessage.buttons.map((btn, i) => (
                        <BubbleButton key={i}>{btn.text}</BubbleButton>
                      ))}
                  </IncomingBubble>
                )}
              </div>
            </PhoneFrame>

            <Divider
              text={
                state.convertToFollower
                  ? "They followed you"
                  : "They tapped the button"
              }
            />

            <PhoneFrame label="Your main message">
              <IGHeader avatar={avatar} username={username} />
              <div className="flex flex-col gap-3 bg-white p-3.5">
                {state.convertToFollower && <OutgoingBubble>I&apos;m Following</OutgoingBubble>}
                {responseBubble}
              </div>
            </PhoneFrame>
          </>
        )}

        {/* STORY */}
        {state.triggerType === "STORY_REPLY" && (
          <PhoneFrame label="Story reply and your DM">
            <IGHeader avatar={avatar} username={username} />
            <div className="flex flex-col gap-3 bg-white p-3.5">
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-[11px] text-neutral-500">Replied to your story</span>
                <MediaThumb src={mediaPreview} className="h-40 w-28 rounded-[14px]" />
                <OutgoingBubble>{triggerMessage}</OutgoingBubble>
              </div>
              {responseBubble}
            </div>
          </PhoneFrame>
        )}

        {/* DM */}
        {state.triggerType === "DM" && (
          <PhoneFrame label="Incoming DM and your reply">
            <IGHeader avatar={avatar} username={username} />
            <div className="flex flex-col gap-3 bg-white p-3.5">
              <OutgoingBubble>{triggerMessage}</OutgoingBubble>
              {responseBubble}
            </div>
          </PhoneFrame>
        )}
      </div>
    </section>
  );
}

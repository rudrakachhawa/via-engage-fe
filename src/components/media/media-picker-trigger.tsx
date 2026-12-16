"use client"

import { useAutomationBuilder } from "@/hooks/use-automation-builder";
import { useUserMedia } from "@/hooks/use-media-picker";
import { ImageIcon } from "lucide-react";

interface MediaPickerTriggerProps {

  type: "FEED" | "STORY";

  onClick: () => void;

  label?: string;
}

export function MediaPickerTrigger({
  type,
  onClick,
  label,
}: MediaPickerTriggerProps) {
  const { state } = useAutomationBuilder()
  const mediaId = {
    targetContentId: state.targetContentId
  }
  const media = useUserMedia(type, state.igUserId || "").data?.find((item: { id: string }) => item.id == mediaId.targetContentId)
  const hasMedia = !!media;

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-[12px] border border-input bg-card p-2.5 text-left transition-[border-color,background-color] duration-150 hover:border-border-strong hover:bg-paper"
    >
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[8px] bg-paper-sunken">
        {hasMedia ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={
              media.thumbnailUrl ||
              media.mediaUrl ||
              undefined
            }
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ImageIcon className="h-5 w-5 text-muted-foreground" aria-hidden />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">
          {hasMedia
            ? type === "FEED" ? "Post selected" : "Story selected"
            : `Choose a ${type === "FEED" ? "post or reel" : "story"}`}
        </p>

        <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
          {hasMedia
            ? type === "FEED"
              ? media.caption &&
                media.caption.trim()
                ? media.caption
                : "No caption"
              : "Replies to this story start the automation"
            : label
              ? `Only ${type === "FEED" ? "comments on it" : "replies to it"} will start the automation`
              : "Select media"}
        </p>
      </div>

      <span className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-ink-soft">
        {hasMedia ? "Change" : "Browse"}
      </span>
    </button>
  );
}


import { Check } from "lucide-react";

import type { MediaItem, MediaSelection } from "@/types/api";

interface MediaCardProps {
    media: MediaItem;

    type: "FEED" | "STORY";

    selected?: boolean;

    onSelect?: (
        selection: MediaSelection
    ) => void;
}

export function MediaCard({
    media,
    type,
    selected,
    onSelect,
}: MediaCardProps) {
    return (
        <button
            type="button"
            aria-pressed={Boolean(selected)}
            onClick={() =>
                onSelect?.({
                    targetContentId: media.id,
                    targetContentType: media.type,
                    targetContentUrl: media.permalink,
                    targetThumbnailUrl: media.thumbnailUrl || media.mediaUrl || null,
                })
            }
            className={`
          group relative overflow-hidden
          rounded-[12px] border bg-card text-left
          transition-[border-color,box-shadow] duration-150
          ${selected
                    ? "border-ink shadow-[0_0_0_3px_var(--amber)]"
                    : "border-border hover:border-border-strong"
                }
        `}
        >
            <div className="relative aspect-square overflow-hidden bg-paper-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={
                        media.thumbnailUrl ||
                        media.mediaUrl ||
                        undefined
                    }
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                {selected && (
                    <span
                        className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-ink shadow-[var(--shadow-md)]"
                    >
                        <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                        <span className="sr-only">Selected</span>
                    </span>
                )}
            </div>

            <div className="p-2.5">
                <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                    {type === "FEED"
                        ? media.caption ||
                        "No caption"
                        : "Instagram story"}
                </p>
            </div>
        </button>
    );
}

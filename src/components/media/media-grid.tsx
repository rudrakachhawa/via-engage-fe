"use client"
import { useAutomationBuilder } from "@/hooks/use-automation-builder";
import type { MediaItem, MediaSelection } from "@/types/api";
import { MediaCard } from "./media-card";

interface MediaGridProps {
    type: "FEED" | "STORY";

    media: MediaItem[];
    onSelect?: (selection: MediaSelection) => void;
}

export function MediaGrid({
    type,
    media,
    onSelect
}: MediaGridProps) {
    const selectedMediaId = useAutomationBuilder().state.targetContentId

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {media.map((item) => (
                <MediaCard
                    key={item.id}
                    media={item}
                    type={type}
                    selected={item.id == selectedMediaId}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
}

import { Clapperboard, GalleryHorizontal, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/posts";

const TYPE_ICON = { IMAGE: ImageIcon, CAROUSEL: GalleryHorizontal, REEL: Clapperboard } as const;

/** The post's thumbnail with a small type mark; an icon when there is no thumbnail. */
export function PostThumbnail({ post, className }: { post: Pick<Post, "type" | "thumbnailUrl">; className?: string }) {
    const Icon = TYPE_ICON[post.type];
    return (
        <span
            className={cn(
                "relative flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-border bg-paper-sunken",
                className
            )}
        >
            {post.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={post.thumbnailUrl}
                    alt=""
                    className="h-full w-full object-cover"
                    onError={(event) => (event.currentTarget.style.display = "none")}
                />
            ) : (
                <Icon className="h-5 w-5 text-muted-foreground" aria-hidden />
            )}
            {post.thumbnailUrl && post.type !== "IMAGE" && (
                <span className="absolute right-1 top-1 rounded-md bg-ink/70 p-0.5 text-white">
                    <Icon className="h-3 w-3" aria-hidden />
                </span>
            )}
        </span>
    );
}

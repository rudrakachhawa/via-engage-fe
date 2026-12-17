"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clapperboard, GalleryHorizontal, ImageIcon, Loader2, Upload, X } from "lucide-react";

import { InstagramAuthButton } from "@/components/auth/instagram-auth-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useCreatePost } from "@/hooks/posts.hooks";
import { useUserData } from "@/hooks/user.hooks";
import { getApiError, getErrorMessage } from "@/lib/api-error";
import { fallbackImage } from "@/lib/image-fallback";
import {
    CAPTION_MAX,
    HASHTAGS_MAX,
    MAX_CAROUSEL_ITEMS,
    MediaError,
    acceptFor,
    captionProblem,
    countHashtags,
    makeThumbnail,
    prepareMedia,
    releaseItem,
    type PreparedItem,
} from "@/lib/media-prep";
import { cn } from "@/lib/utils";
import type { PostType } from "@/types/posts";

import { PostPreview } from "./post-preview";

const TYPES: { type: PostType; label: string; hint: string; icon: typeof ImageIcon }[] = [
    { type: "IMAGE", label: "Image", hint: "One photo", icon: ImageIcon },
    { type: "CAROUSEL", label: "Carousel", hint: "2–10 photos or videos", icon: GalleryHorizontal },
    { type: "REEL", label: "Reel", hint: "One video, up to 100 MB", icon: Clapperboard },
];

const maxItems = (type: PostType) => (type === "CAROUSEL" ? MAX_CAROUSEL_ITEMS : 1);

/** Which items a post of `type` can keep when the user switches type. */
function compatible(items: PreparedItem[], type: PostType) {
    if (type === "REEL") return items.filter((item) => item.kind === "VIDEO").slice(0, 1);
    if (type === "IMAGE") return items.filter((item) => item.kind === "IMAGE").slice(0, 1);
    return items.slice(0, MAX_CAROUSEL_ITEMS);
}

function StepTitle({ n, children }: { n: number; children: React.ReactNode }) {
    return (
        <CardTitle className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{n}</span>
            {children}
        </CardTitle>
    );
}

export function PostComposer() {
    const router = useRouter();
    const { data: user } = useUserData();
    const accounts = user?.instaAccounts ?? [];

    const [igUserId, setIgUserId] = useState<string>();
    const [type, setType] = useState<PostType>("IMAGE");
    const [items, setItems] = useState<PreparedItem[]>([]);
    const [caption, setCaption] = useState("");
    const [shareToFeed, setShareToFeed] = useState(true);
    const [mediaErrors, setMediaErrors] = useState<string[]>([]);
    const [preparing, setPreparing] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [progress, setProgress] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const createPost = useCreatePost(setProgress);

    const selectedId = igUserId ?? accounts[0]?.igUserId;
    const account = accounts.find((a) => a.igUserId === selectedId);

    // Object URLs of the previews are released when the page closes.
    const itemsRef = useRef(items);
    useEffect(() => {
        itemsRef.current = items;
    }, [items]);
    useEffect(() => () => itemsRef.current.forEach(releaseItem), []);

    const chooseType = (next: PostType) => {
        const kept = compatible(items, next);
        items.filter((item) => !kept.includes(item)).forEach(releaseItem);
        setItems(kept);
        setType(next);
        setMediaErrors([]);
    };

    const addFiles = async (files: File[]) => {
        if (!files.length) return;
        setPreparing(true);
        const errors: string[] = [];
        const prepared: PreparedItem[] = [];
        const room = type === "CAROUSEL" ? MAX_CAROUSEL_ITEMS - items.length : 1;
        if (type === "CAROUSEL" && files.length > room) {
            errors.push(`A carousel can have up to ${MAX_CAROUSEL_ITEMS} items. Only the first ${Math.max(room, 0)} were added.`);
        }
        for (const file of files.slice(0, Math.max(room, 0))) {
            try {
                prepared.push(await prepareMedia(file, type));
            } catch (err) {
                errors.push(err instanceof MediaError ? err.message : `"${file.name}" couldn't be added.`);
            }
        }
        setItems((current) => {
            if (type !== "CAROUSEL" && prepared.length) {
                current.forEach(releaseItem); // a single-item post replaces its item
                return prepared.slice(0, 1);
            }
            return [...current, ...prepared].slice(0, maxItems(type));
        });
        setMediaErrors(errors);
        setPreparing(false);
    };

    const removeItem = (id: string) => {
        setItems((current) => {
            const item = current.find((i) => i.id === id);
            if (item) releaseItem(item);
            return current.filter((i) => i.id !== id);
        });
    };

    const moveItem = (from: number, to: number) => {
        setItems((current) => {
            if (to < 0 || to >= current.length) return current;
            const next = [...current];
            const [moved] = next.splice(from, 1);
            next.splice(to, 0, moved);
            return next;
        });
    };

    const captionIssue = captionProblem(caption);
    const hashtags = countHashtags(caption);
    const itemsIssue =
        type === "CAROUSEL"
            ? items.length < 2 ? "Add at least 2 photos or videos." : null
            : items.length < 1 ? `Add a ${type === "REEL" ? "video" : "photo"}.` : null;
    const canPost = Boolean(selectedId) && !itemsIssue && !captionIssue && !preparing && !createPost.isPending;

    const submit = async () => {
        if (!selectedId || !canPost) return;
        setProgress(0);
        const thumbnail = await makeThumbnail(items[0]);
        createPost.mutate(
            {
                igUserId: selectedId,
                type,
                caption: caption.trim(),
                shareToFeed,
                files: items.map((item) => item.file),
                thumbnail,
            },
            { onSuccess: (post) => router.push(`/posts/${post.id}`) }
        );
    };

    const serverError = createPost.isError ? getApiError(createPost.error) : null;

    return (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-8">
            <div className="flex min-w-0 flex-col gap-6">
                <Card>
                    <CardHeader>
                        <StepTitle n={1}>Instagram account</StepTitle>
                    </CardHeader>
                    <CardContent>
                        {accounts.length > 0 ? (
                            <div role="radiogroup" aria-label="Instagram account" className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                {accounts.map((a) => {
                                    const selected = a.igUserId === selectedId;
                                    return (
                                        <button
                                            key={a.igUserId}
                                            type="button"
                                            role="radio"
                                            aria-checked={selected}
                                            onClick={() => setIgUserId(a.igUserId)}
                                            className={cn(
                                                "flex items-center justify-between gap-3 rounded-[12px] border p-3 text-left transition-[border-color,background-color,box-shadow] duration-150",
                                                selected
                                                    ? "border-ink bg-paper shadow-[0_0_0_3px_var(--amber-soft)]"
                                                    : "border-border hover:border-border-strong hover:bg-paper"
                                            )}
                                        >
                                            <span className="flex min-w-0 items-center gap-3">
                                                <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border bg-paper-sunken">
                                                    {a.avatar && (
                                                        // eslint-disable-next-line @next/next/no-img-element
                                                        <img src={a.avatar} alt="" onError={fallbackImage()} className="h-full w-full object-cover" />
                                                    )}
                                                </span>
                                                <span className="min-w-0">
                                                    <span className="block truncate text-sm font-semibold">@{a.userName}</span>
                                                    <span className="block truncate text-xs text-muted-foreground">{a.name}</span>
                                                </span>
                                            </span>
                                            <span
                                                aria-hidden
                                                className={cn(
                                                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                                                    selected ? "border-ink bg-ink text-accent" : "border-border-strong"
                                                )}
                                            >
                                                {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="flex flex-col items-start gap-3">
                                <p className="text-sm text-muted-foreground">Connect an Instagram professional account to post to it.</p>
                                <InstagramAuthButton variant="primary" buttonText="Connect Instagram" />
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <StepTitle n={2}>Media</StepTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        <div role="radiogroup" aria-label="Post type" className="grid grid-cols-3 gap-2">
                            {TYPES.map(({ type: t, label, hint, icon: Icon }) => (
                                <button
                                    key={t}
                                    type="button"
                                    role="radio"
                                    aria-checked={type === t}
                                    onClick={() => chooseType(t)}
                                    className={cn(
                                        "flex flex-col items-start gap-1 rounded-[12px] border p-3 text-left transition-colors",
                                        type === t ? "border-ink bg-paper shadow-[0_0_0_3px_var(--amber-soft)]" : "border-border hover:border-border-strong hover:bg-paper"
                                    )}
                                >
                                    <Icon className="h-4 w-4" aria-hidden />
                                    <span className="text-sm font-semibold">{label}</span>
                                    <span className="text-xs text-muted-foreground">{hint}</span>
                                </button>
                            ))}
                        </div>

                        {items.length > 0 && (
                            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
                                {items.map((item, i) => (
                                    <li key={item.id} className="group relative aspect-square overflow-hidden rounded-[10px] border border-border bg-paper-sunken">
                                        {item.kind === "VIDEO" ? (
                                            <video src={item.previewUrl} muted playsInline className="h-full w-full object-cover" />
                                        ) : (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={item.previewUrl} alt={`Item ${i + 1}`} className="h-full w-full object-cover" />
                                        )}
                                        {type === "CAROUSEL" && (
                                            <span className="absolute left-1.5 top-1.5 rounded-full bg-ink/75 px-1.5 text-xs font-semibold text-white">{i + 1}</span>
                                        )}
                                        {item.kind === "VIDEO" && item.duration !== undefined && (
                                            <span className="absolute bottom-1.5 left-1.5 rounded bg-ink/75 px-1 text-[11px] font-semibold text-white">
                                                {Math.floor(item.duration / 60)}:{String(Math.round(item.duration % 60)).padStart(2, "0")}
                                            </span>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => removeItem(item.id)}
                                            className="absolute right-1.5 top-1.5 rounded-full bg-white/90 p-0.5 text-ink shadow"
                                            aria-label={`Remove item ${i + 1}`}
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                        {type === "CAROUSEL" && items.length > 1 && (
                                            <span className="absolute bottom-1.5 right-1.5 flex gap-1">
                                                <button
                                                    type="button"
                                                    disabled={i === 0}
                                                    onClick={() => moveItem(i, i - 1)}
                                                    className="rounded-full bg-white/90 p-0.5 text-ink shadow disabled:hidden"
                                                    aria-label={`Move item ${i + 1} earlier`}
                                                >
                                                    <ArrowLeft className="h-3.5 w-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    disabled={i === items.length - 1}
                                                    onClick={() => moveItem(i, i + 1)}
                                                    className="rounded-full bg-white/90 p-0.5 text-ink shadow disabled:hidden"
                                                    aria-label={`Move item ${i + 1} later`}
                                                >
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </button>
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}

                        {items.length < maxItems(type) && (
                            <div
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragging(true);
                                }}
                                onDragLeave={() => setDragging(false)}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    setDragging(false);
                                    addFiles(Array.from(e.dataTransfer.files));
                                }}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-2 rounded-[12px] border-2 border-dashed px-4 py-8 text-center transition-colors",
                                    dragging ? "border-ink bg-paper" : "border-border-strong"
                                )}
                            >
                                {preparing ? (
                                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground motion-reduce:animate-none" aria-hidden />
                                ) : (
                                    <Upload className="h-6 w-6 text-muted-foreground" aria-hidden />
                                )}
                                <p className="text-sm font-semibold">
                                    {preparing ? "Preparing…" : `Drop ${type === "REEL" ? "a video" : type === "IMAGE" ? "a photo" : "photos or videos"} here`}
                                </p>
                                <Button variant="secondary" size="sm" disabled={preparing} onClick={() => inputRef.current?.click()}>
                                    Choose {type === "CAROUSEL" ? "files" : "file"}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    {type === "REEL"
                                        ? "MP4 or MOV, 3 seconds to 15 minutes, up to 100 MB. Vertical 9:16 looks best."
                                        : "Photos between 4:5 portrait and 1.91:1 landscape. Converted to JPEG for Instagram."}
                                </p>
                                <input
                                    ref={inputRef}
                                    type="file"
                                    hidden
                                    multiple={type === "CAROUSEL"}
                                    accept={acceptFor(type)}
                                    onChange={(e) => {
                                        addFiles(Array.from(e.target.files ?? []));
                                        e.target.value = "";
                                    }}
                                />
                            </div>
                        )}

                        {mediaErrors.length > 0 && (
                            <ul className="flex flex-col gap-1 rounded-[10px] bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">
                                {mediaErrors.map((msg) => (
                                    <li key={msg}>{msg}</li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <StepTitle n={3}>Caption</StepTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                        <label htmlFor="post-caption" className="sr-only">
                            Caption
                        </label>
                        <textarea
                            id="post-caption"
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            rows={6}
                            placeholder="Write a caption… #hashtags and @mentions work as usual."
                            className="w-full resize-y rounded-[10px] border border-input bg-card px-3 py-2.5 text-sm leading-6 outline-none transition-colors focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_var(--amber-soft)]"
                            aria-invalid={Boolean(captionIssue)}
                            aria-describedby="caption-count"
                        />
                        <div id="caption-count" className="flex justify-between text-xs text-muted-foreground tabular">
                            <span className={cn(hashtags > HASHTAGS_MAX && "font-semibold text-danger")}>
                                {hashtags}/{HASHTAGS_MAX} hashtags
                            </span>
                            <span className={cn(caption.length > CAPTION_MAX && "font-semibold text-danger")}>
                                {caption.length.toLocaleString("en-IN")}/{CAPTION_MAX.toLocaleString("en-IN")}
                            </span>
                        </div>
                        {captionIssue && <p className="text-sm text-danger">{captionIssue}</p>}

                        {type === "REEL" && (
                            <div className="flex items-center justify-between gap-4 rounded-[10px] border border-border px-3 py-2.5">
                                <span>
                                    <span id="share-to-feed-label" className="block text-sm font-semibold">Also show in the feed grid</span>
                                    <span className="block text-xs text-muted-foreground">Off: the reel only appears in the Reels tab.</span>
                                </span>
                                <Switch checked={shareToFeed} onCheckedChange={setShareToFeed} aria-labelledby="share-to-feed-label" />
                            </div>
                        )}
                    </CardContent>
                </Card>

                <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:flex-row md:items-center md:justify-between">
                    <div className="min-w-0 text-sm">
                        {createPost.isPending ? (
                            <div className="flex flex-col gap-2">
                                <span className="font-semibold">Uploading… {Math.round(progress * 100)}%</span>
                                <span className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-paper-sunken" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Upload progress">
                                    <span className="block h-full rounded-full bg-ink transition-[width]" style={{ width: `${progress * 100}%` }} />
                                </span>
                            </div>
                        ) : serverError ? (
                            <p className="text-danger" role="alert">
                                {getErrorMessage(createPost.error)}{" "}
                                {serverError.code === "PLAN_LIMIT" && (
                                    <Link href="/billing" className="font-semibold underline underline-offset-2">
                                        See plans
                                    </Link>
                                )}
                                {serverError.code === "INSTA_TOKEN_EXPIRED" && (
                                    <Link href="/ig-accounts" className="font-semibold underline underline-offset-2">
                                        Reconnect account
                                    </Link>
                                )}
                            </p>
                        ) : (
                            <p className="text-muted-foreground">
                                {itemsIssue ?? "Posts right away through Instagram's official API. Videos can take a few minutes to process."}
                            </p>
                        )}
                    </div>
                    <Button size="lg" onClick={submit} disabled={!canPost} className="shrink-0">
                        {createPost.isPending && <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />}
                        Post now
                    </Button>
                </div>
            </div>

            <aside className="xl:sticky xl:top-8 xl:self-start">
                <p className="mb-3 text-sm font-semibold text-muted-foreground">Preview</p>
                <PostPreview type={type} items={items} caption={caption} account={account} />
            </aside>
        </div>
    );
}

/*
 * Prepares media in the browser before it is uploaded for an Instagram post.
 * Instagram's publishing API takes JPEG images only, so every image is
 * re-encoded as JPEG here (this also strips location metadata), scaled down
 * to Instagram's 1440 px width. Videos are checked, not converted.
 */

import type { PostType } from "@/types/posts";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
// The upload goes through Cloudflare, which refuses request bodies over 100 MB.
export const MAX_VIDEO_BYTES = 100 * 1024 * 1024;
export const MAX_CAROUSEL_ITEMS = 10;
export const CAPTION_MAX = 2200;
export const HASHTAGS_MAX = 30;

const MAX_IMAGE_WIDTH = 1440;
const THUMBNAIL_WIDTH = 360;
// Feed posts: from 4:5 (portrait) to 1.91:1 (landscape).
const MIN_FEED_RATIO = 4 / 5;
const MAX_FEED_RATIO = 1.91;
const REEL_MIN_SECONDS = 3;
const REEL_MAX_SECONDS = 15 * 60;
const CAROUSEL_VIDEO_MAX_SECONDS = 60;

const VIDEO_TYPES = ["video/mp4", "video/quicktime"];

export interface PreparedItem {
    id: string;
    kind: "IMAGE" | "VIDEO";
    /** The file to upload: a JPEG for images, the original for videos. */
    file: File;
    /** Object URL for previews. Revoke with releaseItem when removed. */
    previewUrl: string;
    width: number;
    height: number;
    /** Videos only, in seconds. */
    duration?: number;
}

export class MediaError extends Error {}

export function isVideoFile(file: File) {
    return file.type.startsWith("video/");
}

export function acceptFor(type: PostType) {
    if (type === "REEL") return "video/mp4,video/quicktime";
    if (type === "IMAGE") return "image/*";
    return "image/*,video/mp4,video/quicktime";
}

export function releaseItem(item: PreparedItem) {
    URL.revokeObjectURL(item.previewUrl);
}

function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
    return new Promise((resolve, reject) =>
        canvas.toBlob(
            (blob) => (blob ? resolve(blob) : reject(new MediaError("The image couldn't be converted."))),
            "image/jpeg",
            quality
        )
    );
}

function draw(source: CanvasImageSource, width: number, height: number, maxWidth: number) {
    const scale = Math.min(1, maxWidth / width);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new MediaError("This browser can't process images.");
    // JPEG has no transparency: transparent areas become white, not black.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    return canvas;
}

function baseName(name: string) {
    return name.replace(/\.[^.]+$/, "") || "image";
}

async function prepareImage(file: File): Promise<PreparedItem> {
    let bitmap: ImageBitmap;
    try {
        // Applies the photo's EXIF rotation, so portrait phone photos stay upright.
        bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
        throw new MediaError(`"${file.name}" couldn't be read. Use a JPEG, PNG or WebP image.`);
    }
    const { width, height } = bitmap;
    const ratio = width / height;
    if (ratio < MIN_FEED_RATIO - 0.01 || ratio > MAX_FEED_RATIO + 0.01) {
        bitmap.close();
        throw new MediaError(
            `"${file.name}" is ${ratio < 1 ? "too tall" : "too wide"} for Instagram. Crop it to between 4:5 (portrait) and 1.91:1 (landscape).`
        );
    }

    const canvas = draw(bitmap, width, height, MAX_IMAGE_WIDTH);
    bitmap.close();
    let blob = await canvasToJpeg(canvas, 0.9);
    if (blob.size > MAX_IMAGE_BYTES) blob = await canvasToJpeg(canvas, 0.75);
    if (blob.size > MAX_IMAGE_BYTES) throw new MediaError(`"${file.name}" is too large even after compressing.`);

    const jpeg = new File([blob], `${baseName(file.name)}.jpg`, { type: "image/jpeg" });
    return {
        id: crypto.randomUUID(),
        kind: "IMAGE",
        file: jpeg,
        previewUrl: URL.createObjectURL(jpeg),
        width: canvas.width,
        height: canvas.height,
    };
}

function loadVideo(url: string): Promise<HTMLVideoElement> {
    return new Promise((resolve, reject) => {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.muted = true;
        video.playsInline = true;
        video.onloadedmetadata = () => resolve(video);
        video.onerror = () => reject(new MediaError("The video couldn't be read. Use an MP4 or MOV file (H.264)."));
        video.src = url;
    });
}

async function prepareVideo(file: File, type: PostType): Promise<PreparedItem> {
    if (!VIDEO_TYPES.includes(file.type)) throw new MediaError(`"${file.name}" isn't an MP4 or MOV video.`);
    if (file.size > MAX_VIDEO_BYTES) throw new MediaError(`"${file.name}" is over 100 MB.`);

    const previewUrl = URL.createObjectURL(file);
    try {
        const video = await loadVideo(previewUrl);
        const duration = video.duration;
        if (type === "REEL" && (duration < REEL_MIN_SECONDS || duration > REEL_MAX_SECONDS)) {
            throw new MediaError("A reel must be between 3 seconds and 15 minutes long.");
        }
        if (type === "CAROUSEL" && duration > CAROUSEL_VIDEO_MAX_SECONDS) {
            throw new MediaError(`Videos in a carousel can be up to ${CAROUSEL_VIDEO_MAX_SECONDS} seconds long.`);
        }
        return {
            id: crypto.randomUUID(),
            kind: "VIDEO",
            file,
            previewUrl,
            width: video.videoWidth,
            height: video.videoHeight,
            duration,
        };
    } catch (err) {
        URL.revokeObjectURL(previewUrl);
        throw err;
    }
}

/** Checks and converts one file for a post of `type`. Throws MediaError with a message for the user. */
export async function prepareMedia(file: File, type: PostType): Promise<PreparedItem> {
    if (isVideoFile(file)) {
        if (type === "IMAGE") throw new MediaError("An image post takes an image. Choose Reel for a video.");
        return prepareVideo(file, type);
    }
    if (type === "REEL") throw new MediaError("A reel needs a video (MP4 or MOV).");
    if (!file.type.startsWith("image/")) throw new MediaError(`"${file.name}" isn't an image or a video.`);
    return prepareImage(file);
}

/** A frame of the video, drawn once the video has seeked to it. */
function videoFrame(url: string): Promise<HTMLVideoElement> {
    return new Promise((resolve, reject) => {
        const video = document.createElement("video");
        video.muted = true;
        video.playsInline = true;
        video.preload = "auto";
        const timer = setTimeout(() => reject(new Error("timeout")), 8000);
        video.onloadeddata = () => {
            video.currentTime = Math.min(0.5, video.duration / 2 || 0);
        };
        video.onseeked = () => {
            clearTimeout(timer);
            resolve(video);
        };
        video.onerror = () => {
            clearTimeout(timer);
            reject(new Error("video error"));
        };
        video.src = url;
    });
}

/** A small JPEG of the first item, for the post list. Null when it can't be made. */
export async function makeThumbnail(item: PreparedItem): Promise<Blob | null> {
    try {
        if (item.kind === "IMAGE") {
            const bitmap = await createImageBitmap(item.file);
            const canvas = draw(bitmap, bitmap.width, bitmap.height, THUMBNAIL_WIDTH);
            bitmap.close();
            return await canvasToJpeg(canvas, 0.75);
        }
        const video = await videoFrame(item.previewUrl);
        const canvas = draw(video, video.videoWidth, video.videoHeight, THUMBNAIL_WIDTH);
        return await canvasToJpeg(canvas, 0.75);
    } catch {
        return null;
    }
}

/** Instagram's caption limits; returns the problem, or null. */
export function captionProblem(caption: string): string | null {
    if (caption.length > CAPTION_MAX) return `The caption can be up to ${CAPTION_MAX.toLocaleString("en-IN")} characters.`;
    const hashtags = caption.match(/#[\p{L}\p{N}_]+/gu)?.length ?? 0;
    if (hashtags > HASHTAGS_MAX) return `Instagram allows up to ${HASHTAGS_MAX} hashtags. This caption has ${hashtags}.`;
    return null;
}

export function countHashtags(caption: string) {
    return caption.match(/#[\p{L}\p{N}_]+/gu)?.length ?? 0;
}

import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
    href?: string;
    tone?: "ink" | "light";
    showWordmark?: boolean;
    className?: string;
    size?: number;
}

export function Logo({
    href = "/",
    tone = "ink",
    showWordmark = true,
    className,
    size = 32,
}: LogoProps) {
    return (
        <Link
            href={href}
            aria-label="ezzzDM home"
            className={cn(
                "inline-flex items-center gap-2 rounded-md",
                tone === "light" ? "text-white" : "text-ink",
                className
            )}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={tone === "light" ? "/brand/owl-light.png" : "/brand/owl.png"}
                alt=""
                width={size}
                height={size}
                className="shrink-0"
            />
            {showWordmark && <Wordmark />}
        </Link>
    );
}

export function Wordmark({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                "font-display text-[1.35rem] font-bold leading-none tracking-[-0.03em]",
                className
            )}
        >
            ezzz<span className="font-extrabold">DM</span>
        </span>
    );
}

import Link from "next/link";
import { Lock } from "lucide-react";

/** Marks a feature the user's plan doesn't include; links to the plans. */
export function ProBadge({ label = "Pro" }: { label?: string }) {
    return (
        <Link
            href="/billing"
            className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-ink hover:bg-accent"
            title="Available on Pro and Growth. See plans."
        >
            <Lock className="h-3 w-3" aria-hidden />
            {label}
        </Link>
    );
}

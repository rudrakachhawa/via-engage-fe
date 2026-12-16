import { cn } from "@/lib/utils";

interface KeywordChipProps {
    children: React.ReactNode;
    className?: string;
}

/** A literal keyword the automation listens for. Mono, because it is matched as typed. */
export function KeywordChip({ children, className }: KeywordChipProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-md bg-accent-soft px-1.5 py-0.5",
                "font-mono text-xs font-medium text-accent-ink",
                className
            )}
        >
            {children}
        </span>
    );
}

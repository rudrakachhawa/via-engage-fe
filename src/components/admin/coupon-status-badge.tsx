import { cn } from "@/lib/utils";
import type { CouponStatus } from "@/types/billing";

const STYLE: Record<CouponStatus, { label: string; className: string }> = {
    ACTIVE: { label: "Active", className: "bg-success-soft text-success" },
    INACTIVE: { label: "Turned off", className: "bg-paper-sunken text-muted-foreground" },
    EXPIRED: { label: "Expired", className: "bg-paper-sunken text-muted-foreground" },
    EXHAUSTED: { label: "Fully used", className: "bg-accent-soft text-accent-ink" },
};

export function CouponStatusBadge({ status }: { status: CouponStatus }) {
    const { label, className } = STYLE[status];
    return <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", className)}>{label}</span>;
}

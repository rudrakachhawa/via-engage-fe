"use client"
import { Eye, EyeOff } from "lucide-react";

interface AutomationStatusBadgeProps {
    isActive: boolean;
}

/** Live automations are watched by the owl; paused ones are asleep. */
export function AutomationStatusBadge({
    isActive,
}: AutomationStatusBadgeProps) {
    return (
        <span
            className={`
          inline-flex items-center gap-1.5
          rounded-full border
          px-2.5 py-0.5
          text-xs font-semibold
          ${isActive
                    ? "border-success/25 bg-success-soft text-success"
                    : "border-border bg-paper-sunken text-muted-foreground"
                }
        `}
        >
            {isActive ? (
                <Eye className="h-3.5 w-3.5" aria-hidden />
            ) : (
                <EyeOff className="h-3.5 w-3.5" aria-hidden />
            )}
            {isActive ? "Live" : "Paused"}
        </span>
    );
}

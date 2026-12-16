import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface OnboardingStepProps {
    step: number;
    title: string;
    description: string;
    status: "completed" | "active" | "pending";
    children?: React.ReactNode;
}

export function OnboardingStep({
    step,
    title,
    description,
    status,
    children,
}: OnboardingStepProps) {
    return (
        <li
            className={cn(
                "relative grid grid-cols-[2rem_1fr] gap-x-4 pb-7 last:pb-0",
                "before:absolute before:left-[15px] before:top-9 before:bottom-1 before:w-px before:bg-border last:before:hidden"
            )}
        >
            <span
                className={cn(
                    "relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold",
                    status === "completed" && "bg-ink text-accent",
                    status === "active" && "bg-accent text-ink ring-4 ring-accent-soft",
                    status === "pending" && "border border-border-strong bg-card text-muted-foreground"
                )}
            >
                {status === "completed" ? <Check className="h-4 w-4" aria-hidden /> : step}
                <span className="sr-only">
                    {status === "completed" ? " (done)" : status === "active" ? " (next)" : " (later)"}
                </span>
            </span>

            <div className="pt-1">
                <h3
                    className={cn(
                        "text-[15px] font-semibold",
                        status === "completed" && "text-muted-foreground line-through decoration-border-strong",
                        status === "pending" && "text-muted-foreground"
                    )}
                >
                    {title}
                </h3>

                <p className="mt-1 max-w-[56ch] text-sm leading-6 text-muted-foreground">
                    {description}
                </p>

                {children && <div className="mt-4">{children}</div>}
            </div>
        </li>
    );
}

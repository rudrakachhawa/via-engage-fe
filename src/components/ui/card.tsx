import * as React from "react";

import { cn } from "@/lib/utils";

function Card({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                [
                    "rounded-[14px] border border-border",
                    "bg-card text-card-foreground",
                    "shadow-[var(--shadow-sm)]",
                ],
                className
            )}
            {...props}
        />
    );
}

function CardHeader({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                "flex flex-col gap-1 border-b border-border px-5 py-4 md:px-6",
                className
            )}
            {...props}
        />
    );
}

function CardTitle({
    className,
    ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3
            className={cn(
                "text-base font-semibold leading-tight tracking-[-0.01em]",
                className
            )}
            {...props}
        />
    );
}

function CardContent({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn("p-5 md:p-6", className)} {...props} />
    );
}

export {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
};

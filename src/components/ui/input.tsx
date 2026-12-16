import * as React from "react";

import { cn } from "@/lib/utils";

export const fieldClassName = [
    "w-full rounded-[10px] border border-input",
    "bg-card px-3.5",
    "text-sm text-foreground",
    "placeholder:text-muted-foreground/80",
    "outline-none",
    "transition-[border-color,box-shadow] duration-150",
    "hover:border-border-strong",
    "focus:border-ink focus:shadow-[0_0_0_3px_var(--amber-soft)]",
    "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

function Input({
    className,
    type,
    ...props
}: React.ComponentProps<"input">) {
    return (
        <input
            type={type}
            className={cn(fieldClassName, "h-10", className)}
            {...props}
        />
    );
}

function Textarea({
    className,
    ...props
}: React.ComponentProps<"textarea">) {
    return (
        <textarea
            className={cn(fieldClassName, "min-h-[120px] py-3 leading-6", className)}
            {...props}
        />
    );
}

function Label({
    className,
    ...props
}: React.ComponentProps<"label">) {
    return (
        <label
            className={cn("mb-1.5 block text-sm font-medium text-foreground", className)}
            {...props}
        />
    );
}

export { Input, Textarea, Label };

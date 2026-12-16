import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
    [
        "inline-flex items-center justify-center gap-2 whitespace-nowrap",
        "rounded-[10px] text-sm font-semibold",
        "transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out",
        "active:translate-y-px",
        "disabled:pointer-events-none disabled:opacity-50",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        "[&_svg]:shrink-0",
    ],
    {
        variants: {
            variant: {
                primary: [
                    "bg-primary text-primary-foreground",
                    "shadow-[var(--shadow-sm)]",
                    "hover:bg-primary-hover",
                ],

                accent: [
                    "bg-accent text-accent-foreground",
                    "shadow-[var(--shadow-sm)]",
                    "hover:bg-accent-hover",
                ],

                secondary: [
                    "border border-input",
                    "bg-card text-foreground",
                    "hover:border-border-strong hover:bg-muted",
                ],

                ghost: [
                    "text-foreground",
                    "hover:bg-muted",
                ],

                danger: [
                    "bg-danger text-white",
                    "hover:bg-danger-hover",
                ],

                "danger-ghost": [
                    "text-danger",
                    "hover:bg-danger-soft",
                ],
            },

            size: {
                sm: "h-9 px-3",
                md: "h-10 px-4",
                lg: "h-12 px-5 text-[15px]",
                icon: "size-10",
                "icon-sm": "size-8 rounded-lg",
            },
        },

        defaultVariants: {
            variant: "primary",
            size: "md",
        },
    }
);

export interface ButtonProps
    extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> { }

function Button({
    className,
    variant,
    size,
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };

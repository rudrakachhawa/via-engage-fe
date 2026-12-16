import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    description?: React.ReactNode;
    actions?: React.ReactNode;
    className?: string;
}

export function PageHeader({ title, description, actions, className }: PageHeaderProps) {
    return (
        <div
            className={cn(
                "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
                className
            )}
        >
            <div className="min-w-0">
                <h1 className="font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.25rem]">
                    {title}
                </h1>
                {description && (
                    <p className="mt-2 max-w-[62ch] text-[15px] leading-6 text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
    );
}

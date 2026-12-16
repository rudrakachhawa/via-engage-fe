interface EditorCardProps {
    title: string;

    description?: string;

    children: React.ReactNode;

    rightSection?: React.ReactNode;

    step?: number;

    /** Missing details to show on this step, if any. */
    issues?: string[];
}

export function EditorCard({
    title,
    description,
    children,
    rightSection,
    step,
    issues = [],
}: EditorCardProps) {
    const hasIssues = issues.length > 0;
    return (
        <section
            id={step !== undefined ? `editor-step-${step}` : undefined}
            className={`scroll-mt-40 rounded-[16px] border bg-card shadow-[var(--shadow-sm)] transition-colors ${hasIssues ? "border-accent ring-2 ring-accent-soft" : "border-border"}`}
        >
            <div className="flex items-start justify-between gap-4 px-5 pb-1 pt-5 md:px-6 md:pt-6">
                <div className="flex items-start gap-3">
                    {step !== undefined && (
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-accent">
                            {step}
                        </span>
                    )}
                    <div>
                        <h2 className="text-lg font-semibold leading-snug tracking-[-0.01em]">
                            {title}
                        </h2>

                        {description && (
                            <p className="mt-0.5 text-sm leading-6 text-muted-foreground">
                                {description}
                            </p>
                        )}
                    </div>
                </div>

                {rightSection}
            </div>

            {hasIssues && (
                <ul className="mx-5 mt-3 flex flex-col gap-1 rounded-[10px] bg-accent-soft px-4 py-3 text-sm text-ink md:mx-6" aria-label="Missing details">
                    {issues.map((issue) => (
                        <li key={issue} className="flex gap-2">
                            <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-ink" />
                            {issue}
                        </li>
                    ))}
                </ul>
            )}

            <div className="p-5 md:p-6">
                {children}
            </div>
        </section>
    );
}

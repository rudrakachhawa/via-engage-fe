export function StatTile({ label, value, note }: { label: string; value: number | string; note?: string }) {
    return (
        <div className="rounded-[14px] border border-border bg-card px-4 py-3.5 shadow-[var(--shadow-sm)]">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="tabular mt-0.5 text-2xl font-semibold leading-tight">
                {typeof value === "number" ? value.toLocaleString("en-IN") : value}
            </p>
            {note && <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>}
        </div>
    );
}

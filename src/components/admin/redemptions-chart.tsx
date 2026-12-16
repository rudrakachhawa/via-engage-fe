"use client";

import { useMemo, useState } from "react";

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_DAYS = 90;

/** Every day from the first redemption (at most 90 days back) to today, zeros filled in. */
function fillDays(points: { date: string; count: number }[]) {
    if (points.length === 0) return [];
    const counts = new Map(points.map((p) => [p.date, p.count]));
    const today = new Date(Date.now() + 330 * 60 * 1000).toISOString().slice(0, 10);
    const startMs = Math.max(Date.parse(points[0].date), Date.parse(today) - (MAX_DAYS - 1) * DAY_MS);
    const days: { date: string; count: number }[] = [];
    for (let t = startMs; t <= Date.parse(today); t += DAY_MS) {
        const date = new Date(t).toISOString().slice(0, 10);
        days.push({ date, count: counts.get(date) ?? 0 });
    }
    return days;
}

const dayLabel = (date: string) =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

/** Redemptions per day: one series, so no legend; hover a day for its count. */
export function RedemptionsChart({ points }: { points: { date: string; count: number }[] }) {
    const days = useMemo(() => fillDays(points), [points]);
    const [hover, setHover] = useState<number | null>(null);

    if (days.length === 0) {
        return <p className="py-10 text-center text-sm text-muted-foreground">No redemptions yet.</p>;
    }
    const max = Math.max(...days.map((d) => d.count), 1);
    const active = hover !== null ? days[hover] : null;

    return (
        <figure>
            <div className="relative">
                <div className="flex h-40 items-end gap-[2px] border-b border-border" onMouseLeave={() => setHover(null)}>
                    {days.map((d, i) => (
                        // The hit area is the whole column, taller than the bar.
                        <div
                            key={d.date}
                            className="flex h-full min-w-0 flex-1 items-end"
                            onMouseEnter={() => setHover(i)}
                            aria-hidden
                        >
                            <div
                                className={`w-full rounded-t-[4px] ${hover === i ? "bg-accent" : "bg-ink"}`}
                                style={{ height: d.count ? `${Math.max((d.count / max) * 100, 3)}%` : 0 }}
                            />
                        </div>
                    ))}
                </div>
                {active && hover !== null && (
                    <div
                        className="pointer-events-none absolute -top-2 -translate-x-1/2 -translate-y-full rounded-[8px] bg-ink px-2.5 py-1.5 text-xs text-white shadow-[var(--shadow-md)]"
                        style={{ left: `${((hover + 0.5) / days.length) * 100}%` }}
                    >
                        <span className="block text-rail-text">{dayLabel(active.date)}</span>
                        <span className="tabular font-semibold">{active.count} redeemed</span>
                    </div>
                )}
            </div>
            <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
                <span>{dayLabel(days[0].date)}</span>
                <span>Peak: {max} a day</span>
                <span>{dayLabel(days[days.length - 1].date)}</span>
            </div>
            <table className="sr-only">
                <caption>Redemptions per day</caption>
                <tbody>
                    {points.map((p) => (
                        <tr key={p.date}><th scope="row">{p.date}</th><td>{p.count}</td></tr>
                    ))}
                </tbody>
            </table>
        </figure>
    );
}

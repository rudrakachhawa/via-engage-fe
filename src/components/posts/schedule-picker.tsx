"use client";

import { addDays, format } from "date-fns";

import { buildScheduleDate, dayLabel, dayOffsetOf } from "@/lib/schedule";
import { cn } from "@/lib/utils";

interface SchedulePickerProps {
    value: Date;
    onChange: (date: Date) => void;
    /** Days ahead the plan allows: chips for today plus this many days. */
    daysAhead: number;
    idPrefix?: string;
}

/** Day chips plus a time field, in the browser's time zone. */
export function SchedulePicker({ value, onChange, daysAhead, idPrefix = "schedule" }: SchedulePickerProps) {
    const offset = dayOffsetOf(value);
    const time = format(value, "HH:mm");
    const days = Array.from({ length: daysAhead + 1 }, (_, i) => i);
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return (
        <div className="flex flex-col gap-3">
            <div role="radiogroup" aria-label="Day" className="flex flex-wrap gap-2">
                {days.map((i) => {
                    const date = addDays(new Date(), i);
                    const selected = i === offset;
                    return (
                        <button
                            key={i}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            aria-label={format(date, "EEEE d MMMM")}
                            onClick={() => onChange(buildScheduleDate(i, time))}
                            className={cn(
                                "flex min-w-16 flex-col items-center rounded-[10px] border px-3 py-1.5 text-center transition-colors",
                                selected ? "border-ink bg-ink text-white" : "border-border hover:border-border-strong hover:bg-paper"
                            )}
                        >
                            <span className="text-xs font-semibold">{dayLabel(i, date)}</span>
                            <span className={cn("text-[11px]", selected ? "text-white/75" : "text-muted-foreground")}>
                                {format(date, "MMM d")}
                            </span>
                        </button>
                    );
                })}
            </div>
            <div className="flex items-center gap-3">
                <label htmlFor={`${idPrefix}-time`} className="text-sm font-semibold">
                    Time
                </label>
                <input
                    id={`${idPrefix}-time`}
                    type="time"
                    step={300}
                    value={time}
                    onChange={(e) => e.target.value && onChange(buildScheduleDate(offset, e.target.value))}
                    className="h-10 rounded-[10px] border border-input bg-card px-3 text-sm outline-none focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_var(--amber-soft)]"
                />
                <span className="text-xs text-muted-foreground">{zone}</span>
            </div>
        </div>
    );
}

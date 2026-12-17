import { addDays, differenceInCalendarDays, format, startOfDay } from "date-fns";

/** No plan schedules further ahead than this. */
export const MAX_SCHEDULE_DAYS = 7;
const MIN_LEAD_MS = 2 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** `dayOffset` days from today at "HH:mm", in the browser's time zone. */
export function buildScheduleDate(dayOffset: number, time: string): Date {
    const [hours, minutes] = time.split(":").map(Number);
    const date = addDays(startOfDay(new Date()), dayOffset);
    date.setHours(hours || 0, minutes || 0, 0, 0);
    return date;
}

export function dayOffsetOf(date: Date): number {
    return differenceInCalendarDays(date, new Date());
}

/** A sensible first suggestion: tomorrow 10:00, or in an hour when the plan only allows today. */
export function defaultScheduleDate(daysAhead: number): Date {
    if (daysAhead >= 1) return buildScheduleDate(1, "10:00");
    const date = new Date(Date.now() + 60 * 60 * 1000);
    date.setMinutes(Math.ceil(date.getMinutes() / 5) * 5, 0, 0);
    return date;
}

/** Checks a schedule time against the plan; returns the problem, or null. */
export function scheduleProblem(date: Date, daysAhead: number): string | null {
    if (Number.isNaN(date.getTime())) return "Pick a date and time.";
    if (date.getTime() < Date.now() + MIN_LEAD_MS) return "Pick a time at least a few minutes from now, or post it now.";
    if (date.getTime() > Date.now() + daysAhead * DAY_MS) {
        return `You can schedule up to ${daysAhead} day${daysAhead === 1 ? "" : "s"} ahead (${format(
            new Date(Date.now() + daysAhead * DAY_MS),
            "EEE d MMM, h:mm a"
        )}).`;
    }
    return null;
}

export function dayLabel(offset: number, date: Date = addDays(new Date(), offset)): string {
    if (offset === 0) return "Today";
    if (offset === 1) return "Tomorrow";
    return format(date, "EEE d");
}

/** "Today, 10:00 AM", "Tomorrow, 9:30 PM" or "Sat 20 Dec, 10:00 AM". */
export function formatScheduled(iso: string | Date): string {
    const date = typeof iso === "string" ? new Date(iso) : iso;
    const offset = dayOffsetOf(date);
    const day = offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : format(date, "EEE d MMM");
    return `${day}, ${format(date, "h:mm a")}`;
}

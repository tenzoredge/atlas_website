/** Working-hours clock behind the SLA explainer on the home page. Times are minutes since midnight. */
export const OPEN = 9 * 60;
export const CLOSE = 18 * 60;
export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday"] as const;

export interface ClockSegment {
  day: number;
  kind: "run" | "wait";
  from: number;
  to: number;
}

export interface ClockResult {
  segments: ClockSegment[];
  due: { day: number; minute: number };
}

interface ClockInput {
  reportedAt: number;
  targetMinutes: number;
  waitMinutes: number;
  holidays: readonly number[];
}

/** The clock runs for an hour, waits for the customer if asked to, then runs out the target. */
export function runSlaClock({
  reportedAt,
  targetMinutes,
  waitMinutes,
  holidays,
}: ClockInput): ClockResult {
  const firstRun = waitMinutes > 0 ? Math.min(60, targetMinutes) : targetMinutes;
  const phases = [
    { kind: "run" as const, left: firstRun },
    { kind: "wait" as const, left: waitMinutes },
    { kind: "run" as const, left: targetMinutes - firstRun },
  ].filter((phase) => phase.left > 0);

  const segments: ClockSegment[] = [];
  let day = 0;
  let minute = Math.max(reportedAt, OPEN);

  for (const phase of phases) {
    let left = phase.left;
    while (left > 0) {
      if (minute >= CLOSE || holidays.includes(day)) {
        day += 1;
        minute = OPEN;
        continue;
      }
      const to = Math.min(CLOSE, minute + left);
      segments.push({ day, kind: phase.kind, from: minute, to });
      left -= to - minute;
      minute = to;
    }
  }

  return { segments, due: { day, minute } };
}

export function formatMinute(total: number): string {
  const minute = total % (24 * 60);
  const hour = Math.floor(minute / 60);
  const mins = String(minute % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${mins} ${hour < 12 ? "am" : "pm"}`;
}

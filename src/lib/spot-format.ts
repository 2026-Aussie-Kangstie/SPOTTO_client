import type { Hobby } from "@/api/users";

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function formatSpotDate(startsAt: string) {
  const date = new Date(startsAt);
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function formatSpotTime(startsAt: string) {
  const date = new Date(startsAt);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export const CATEGORY_LABELS: Record<Hobby, string> = {
  SPORT: "Sport",
  FOOD: "Food",
  SHOPPING: "Shopping",
  CULTURE: "Culture",
  ENTERTAINMENT: "Entertainment",
  TRAVEL: "Travel",
  CRAFT: "Craft",
};

export type ClockTime = { hour: number; minute: number };

export function roundUpClock(date: Date, step: number): ClockTime {
  const stepMs = step * 60 * 1000;
  const rounded = new Date(Math.ceil(date.getTime() / stepMs) * stepMs);
  return { hour: rounded.getHours(), minute: rounded.getMinutes() };
}

export function formatClock({ hour, minute }: ClockTime) {
  return `${pad(hour)}:${pad(minute)}`;
}

function atClock(base: Date, { hour, minute }: ClockTime) {
  return new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate(),
    hour,
    minute,
  );
}

function nextDay(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + 1,
    date.getHours(),
    date.getMinutes(),
  );
}

export function resolveSpotTimes(start: ClockTime, end: ClockTime, now: Date) {
  let startsAt = atClock(now, start);
  if (startsAt.getTime() <= now.getTime()) startsAt = nextDay(startsAt);
  let endsAt = atClock(startsAt, end);
  if (endsAt.getTime() <= startsAt.getTime()) endsAt = nextDay(endsAt);
  return { startsAt, endsAt };
}

export function formatSpotTimeRange(startsAt: string, endsAt?: string) {
  const start = formatSpotTime(startsAt);
  return endsAt ? `${start} ~ ${formatSpotTime(endsAt)}` : start;
}

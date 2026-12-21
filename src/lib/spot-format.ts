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

const INPUT_DATETIME = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/;

export function formatInputDateTime(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function parseInputDateTime(text: string) {
  const match = INPUT_DATETIME.exec(text.trim());
  if (!match) return null;
  const [year, month, day, hour, minute] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day, hour, minute);
  const valid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    date.getHours() === hour &&
    date.getMinutes() === minute;
  return valid ? date : null;
}

export function formatSpotTimeRange(startsAt: string, endsAt?: string) {
  const start = formatSpotTime(startsAt);
  return endsAt ? `${start} ~ ${formatSpotTime(endsAt)}` : start;
}

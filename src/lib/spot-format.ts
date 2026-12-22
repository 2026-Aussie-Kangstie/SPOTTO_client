import type { Hobby } from "@/api/users";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const FULL_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function formatSpotDate(startsAt: string) {
  const date = new Date(startsAt);
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function formatChatDate(sentAt: string) {
  const date = new Date(sentAt);
  return `${WEEKDAYS[date.getDay()]} ${date.getDate()} ${FULL_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function isSameDay(a: string, b: string) {
  const first = new Date(a);
  const second = new Date(b);
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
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

export function formatMinutes(minutes: number) {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

export function nextStepAfter(now: Date, step: number) {
  const current =
    now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  return (Math.floor(current / step) + 1) * step;
}

export function todayAt(minutes: number, now: Date) {
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    Math.floor(minutes / 60),
    minutes % 60,
  );
}

export function formatSpotTimeRange(startsAt: string, endsAt?: string) {
  const start = formatSpotTime(startsAt);
  return endsAt ? `${start} ~ ${formatSpotTime(endsAt)}` : start;
}

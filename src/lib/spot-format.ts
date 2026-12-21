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

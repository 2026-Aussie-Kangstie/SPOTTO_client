const STATE_LIST = [
  { name: "New South Wales", code: "NSW" },
  { name: "Victoria", code: "VIC" },
  { name: "Queensland", code: "QLD" },
  { name: "Western Australia", code: "WA" },
  { name: "South Australia", code: "SA" },
  { name: "Tasmania", code: "TAS" },
  { name: "Australian Capital Territory", code: "ACT" },
  { name: "Northern Territory", code: "NT" },
] as const;

export const STATES = STATE_LIST.map(({ name, code }) => `${name} (${code})`);

export function getStateCode(label: string) {
  return STATE_LIST.find(({ name, code }) => `${name} (${code})` === label)
    ?.code;
}

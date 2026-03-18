export const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Toronto",
  "America/Vancouver",
  "America/Sao_Paulo",
  "America/Mexico_City",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Madrid",
  "Europe/Rome",
  "Europe/Amsterdam",
  "Europe/Stockholm",
  "Europe/Moscow",
  "Africa/Cairo",
  "Africa/Lagos",
  "Africa/Johannesburg",
  "Asia/Dubai",
  "Asia/Karachi",
  "Asia/Kolkata",
  "Asia/Dhaka",
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Kuala_Lumpur",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Australia/Melbourne",
  "Pacific/Auckland",
  "Pacific/Honolulu",
];

export interface ClockConfig {
  id: string;
  timezone: string;
}

export function getCityLabel(timezone: string): string {
  if (timezone === "UTC") return "Universal";
  const parts = timezone.split("/");
  const city = parts[parts.length - 1].replace(/_/g, " ");
  return city;
}

export const DEFAULT_CLOCKS: ClockConfig[] = [
  { id: "clk_1", timezone: "UTC" },
  { id: "clk_2", timezone: "America/New_York" },
  { id: "clk_3", timezone: "Europe/London" },
  { id: "clk_4", timezone: "Asia/Tokyo" },
  { id: "clk_5", timezone: "Australia/Sydney" },
  { id: "clk_6", timezone: "Asia/Dubai" },
  { id: "clk_7", timezone: "Europe/Paris" },
  { id: "clk_8", timezone: "America/Los_Angeles" },
];

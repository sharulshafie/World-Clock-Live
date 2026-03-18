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
  "Pacific/Honolulu"
];

export interface ClockConfig {
  id: string;
  label: string;
  timezone: string;
}

export const DEFAULT_CLOCKS: ClockConfig[] = [
  { id: 'clk_1', label: 'Universal', timezone: 'UTC' },
  { id: 'clk_2', label: 'Headquarters', timezone: 'America/New_York' },
  { id: 'clk_3', label: 'EMEA Office', timezone: 'Europe/London' },
  { id: 'clk_4', label: 'APAC Hub', timezone: 'Asia/Tokyo' },
  { id: 'clk_5', label: 'Oceania', timezone: 'Australia/Sydney' },
  { id: 'clk_6', label: 'Middle East', timezone: 'Asia/Dubai' },
  { id: 'clk_7', label: 'Design Team', timezone: 'Europe/Paris' },
  { id: 'clk_8', label: 'West Coast', timezone: 'America/Los_Angeles' },
];

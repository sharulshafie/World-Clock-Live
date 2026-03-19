export interface ClockConfig {
  id: string;
  timezone: string;
  city: string;
  country: string;
}

export const DEFAULT_CLOCKS: ClockConfig[] = [
  { id: "clk_1", timezone: "UTC",                   city: "Universal Time",  country: "UTC"           },
  { id: "clk_2", timezone: "America/New_York",       city: "New York",        country: "United States" },
  { id: "clk_3", timezone: "Europe/London",          city: "London",          country: "United Kingdom"},
  { id: "clk_4", timezone: "Asia/Tokyo",             city: "Tokyo",           country: "Japan"         },
  { id: "clk_5", timezone: "Australia/Sydney",       city: "Sydney",          country: "Australia"     },
  { id: "clk_6", timezone: "Asia/Dubai",             city: "Dubai",           country: "UAE"           },
  { id: "clk_7", timezone: "Europe/Paris",           city: "Paris",           country: "France"        },
  { id: "clk_8", timezone: "America/Los_Angeles",    city: "Los Angeles",     country: "United States" },
];

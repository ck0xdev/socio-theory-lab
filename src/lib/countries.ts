export const SUPPORTED_COUNTRIES = ["in", "us", "au"] as const;

export type CountryCode = (typeof SUPPORTED_COUNTRIES)[number];

export const DEFAULT_COUNTRY: CountryCode = "in";

const ISO_TO_ROUTE: Record<string, CountryCode> = {
  IN: "in",
  US: "us",
  AU: "au",
};

const US_TIMEZONES = new Set([
  "America/New_York",
  "America/Detroit",
  "America/Kentucky/Louisville",
  "America/Kentucky/Monticello",
  "America/Indiana/Indianapolis",
  "America/Indiana/Vincennes",
  "America/Indiana/Winamac",
  "America/Indiana/Marengo",
  "America/Indiana/Petersburg",
  "America/Indiana/Vevay",
  "America/Indiana/Tell_City",
  "America/Indiana/Knox",
  "America/Chicago",
  "America/Menominee",
  "America/North_Dakota/Center",
  "America/North_Dakota/New_Salem",
  "America/North_Dakota/Beulah",
  "America/Denver",
  "America/Boise",
  "America/Phoenix",
  "America/Los_Angeles",
  "America/Anchorage",
  "America/Juneau",
  "America/Sitka",
  "America/Metlakatla",
  "America/Yakutat",
  "America/Nome",
  "America/Adak",
  "Pacific/Honolulu",
  "US/Eastern",
  "US/Central",
  "US/Mountain",
  "US/Pacific",
  "US/Alaska",
  "US/Hawaii",
  "US/Arizona",
]);

export function isCountryCode(value: string): value is CountryCode {
  return (SUPPORTED_COUNTRIES as readonly string[]).includes(value.toLowerCase());
}

export function resolveCountryFromIso(rawCode: string | null | undefined): CountryCode {
  if (!rawCode) return DEFAULT_COUNTRY;
  return ISO_TO_ROUTE[rawCode.trim().toUpperCase()] ?? DEFAULT_COUNTRY;
}

export function resolveCountryFromTimezone(timeZone: string | undefined): CountryCode {
  if (!timeZone) return DEFAULT_COUNTRY;
  if (US_TIMEZONES.has(timeZone)) return "us";
  if (timeZone.startsWith("Australia/") || timeZone === "Antarctica/Macquarie") {
    return "au";
  }
  return DEFAULT_COUNTRY;
}

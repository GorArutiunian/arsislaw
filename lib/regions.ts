export type Region = "uk" | "eu" | "us" | "mena" | "cis" | "other";

export type RegionInfo = {
  id: Region;
  label: string;
  flag: string;
  currency: string; // symbol
  code: string; // ISO-ish
  /** Fully-loaded annual cost of one admin/operations hire in this region (local currency). */
  adminAnnualCost: number;
  note: string;
};

export const REGIONS: RegionInfo[] = [
  {
    id: "uk",
    label: "United Kingdom",
    flag: "🇬🇧",
    currency: "£",
    code: "GBP",
    adminAnnualCost: 35000,
    note: "Based on UK admin/ops salaries",
  },
  {
    id: "eu",
    label: "Europe (EU)",
    flag: "🇪🇺",
    currency: "€",
    code: "EUR",
    adminAnnualCost: 38000,
    note: "Based on EU average salaries",
  },
  {
    id: "us",
    label: "United States",
    flag: "🇺🇸",
    currency: "$",
    code: "USD",
    adminAnnualCost: 52000,
    note: "Based on US admin/ops salaries",
  },
  {
    id: "mena",
    label: "Middle East",
    flag: "🌍",
    currency: "$",
    code: "USD",
    adminAnnualCost: 30000,
    note: "Based on GCC market rates",
  },
  {
    id: "cis",
    label: "Armenia / CIS",
    flag: "🇦🇲",
    currency: "$",
    code: "USD",
    adminAnnualCost: 14000,
    note: "Based on regional salaries",
  },
  {
    id: "other",
    label: "Other / Global",
    flag: "🌐",
    currency: "$",
    code: "USD",
    adminAnnualCost: 32000,
    note: "Blended global estimate",
  },
];

export const getRegion = (id: Region): RegionInfo =>
  REGIONS.find((r) => r.id === id) ?? REGIONS[0];

/** Working hours in a year for one full-time hire (used to price saved hours). */
export const ANNUAL_WORK_HOURS = 2080;

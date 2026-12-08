/**
 * Tax Law section content.
 *
 * Listings are business-confirmed (Grok Bot inbox); only the fields the
 * business supplied are shown. This is a directory, not legal or tax advice.
 * Verify registration and fees directly with the firm.
 */

import type { City } from "@/lib/food";

export type { City } from "@/lib/food";

export type TaxLawFirm = {
  name: string;
  city?: City;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
};

export const TAX_LAW_FIRMS: ReadonlyArray<TaxLawFirm> = [
  {
    name: "Papasavvas & Liskavidou Law Firm",
    city: "Paphos",
    address: "Apostolou Pavlou 16, 2nd floor, 8046 Paphos, Cyprus",
    phone: "+357 26622400",
    website: "https://lplawyersfirm.com/",
  },
];

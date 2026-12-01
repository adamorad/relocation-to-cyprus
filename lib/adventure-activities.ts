/**
 * Adventure Activities section content.
 *
 * Outdoor adventure parks, ropes courses, team-building and similar outdoor
 * activity providers in Cyprus.
 */

import type { City } from "@/lib/food";

export type { City } from "@/lib/food";

export type AdventureActivity = {
	name: string;
	city?: City | "All Cyprus";
	address?: string;
	phone?: string;
	email?: string;
	website?: string;
};

// Adventure Mountain Park: free listing (REA-279). Values from https://adventuremountainpark.com/en/contact (28 Oct 2026),
// use approved by owner; the second phone (+357 99 674126) is left out because the phone field is a single tel: link.
export const ADVENTURE_ACTIVITIES: ReadonlyArray<AdventureActivity> = [
	{
		name: "Adventure Mountain Park",
		city: "Limassol",
		address: "Doxa Si o Theos, Kyperounda, Limassol, Cyprus",
		phone: "+357 97 772177",
		email: "info@adventuremountainpark.com",
		website: "https://adventuremountainpark.com/",
	},
  {
    name: "Zipline Cyprus",
    city: "Limassol",
    address: "Gerasa, 4543 Limassol, Cyprus",
    phone: "+357 94 595594",
    website: "https://www.zipline.cy",
    email: "hi@zipline.cy",
  },
  {
    name: "Ecophysis Bee & Nature Center",
    city: "Larnaca",
    address: "Vavla 7713, Larnaca",
    phone: "+357 96 373013",
    website: "https://www.ecophysiscy.com",
    email: "contactus@ecophysiscy.com",
  },
  {
    name: "Chris Andreou Quad & Buggy Tours",
    city: "Paphos",
    phone: "+357 99 943142",
    website: "https://www.chrisandreourentals.com",
    email: "chrisandreourentals@gmail.com",
  },
  {
    name: "CyprusWalksEtc",
    city: "All Cyprus",
    phone: "+357 70009089, +357 99458366",
    website: "https://www.cypruswalksetc.com",
    email: "phivos@cypruswalksetc.com",
  },
];

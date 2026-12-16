/**
 * Farmers Markets & Local Produce section content.
 *
 * Curation: municipal markets, weekly laiki agorai (people's markets), and
 * regular farmers markets across Cyprus. Data sourced from Cyprus Municipality
 * websites, Cyprus Agrotourism Company listings, and local knowledge. Opening
 * times and days can change seasonally, verify before visiting.
 */

import type { City as FoodCity } from "@/lib/food";

/** Food cities plus Famagusta district (Deryneia market). */
export type City = FoodCity | "Famagusta";

/** City sections on the page, in display order. */
export const ALL_CITIES: ReadonlyArray<City> = [
	"Nicosia",
	"Limassol",
	"Larnaca",
	"Paphos",
	"Famagusta",
];

/** Anchor id of a city section, e.g. "limassol". */
export const cityAnchor = (c: City) => c.toLowerCase().replace(/\s+/g, "-");

/** City hub each section links to (Famagusta district maps to Ayia Napa). */
export const CITY_HUB: Record<City, string> = {
	Nicosia: "/regions/nicosia/",
	Limassol: "/regions/limassol/",
	Larnaca: "/regions/larnaca/",
	Paphos: "/regions/paphos/",
	"Ayia Napa": "/regions/ayia-napa/",
	Famagusta: "/regions/ayia-napa/",
};

export type FarmersMarket = {
	name: string;
	city: City;
	location: string;
	/** Street address when a source gives one. */
	address?: string;
	/** Display label, e.g. "Saturday" or "Monday to Saturday". */
	dayOfWeek: string;
	/** Days the market runs, for the day filter (defaults to [dayOfWeek]). */
	days?: ReadonlyArray<string>;
	hours?: string;
	produces?: string[];
	why?: string;
	parkingNotes?: string;
};

export type MarketTip = {
	heading: string;
	body: string;
};

// ---------------------------------------------------------------------------
// All days of the week that markets operate (for filter chips)
// ---------------------------------------------------------------------------

export const ALL_MARKET_DAYS = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday",
] as const;

export type MarketDay = (typeof ALL_MARKET_DAYS)[number];

// ---------------------------------------------------------------------------
// Tips
// ---------------------------------------------------------------------------

export const MARKET_TIPS: ReadonlyArray<MarketTip> = [
	{
		heading: "Arrive early for best selection",
		body: "Most market vendors sell out of premium items, fresh halloumi, seasonal berries, the best tomatoes, by 09:00. Arriving at opening time (usually 06:00 to 07:00) gives you first pick and the chance to talk to growers directly.",
	},
	{
		heading: "Haggling is mildly acceptable",
		body: "Light price negotiation is tolerated, especially when buying in larger quantities or near the end of market day. Aggressive haggling is considered rude. Asking 'kalitero timi' (a better price) for a box of produce is fine; pushing hard on single items is not.",
	},
	{
		heading: "Cash is preferred",
		body: "Most stalls at laiki agorai and smaller farmers markets are cash only. A few of the larger municipal market vendors now accept card, but bring €20 to 30 in small notes to be safe. ATMs are usually near the market area.",
	},
	{
		heading: "Seasonal produce differs from Northern Europe",
		body: "Cyprus's produce calendar runs differently: tomatoes, courgettes, peppers, and watermelons peak June to September; citrus (oranges, lemons, mandarins) is excellent November to February; strawberries appear February to April; table grapes ripen August to October. The outdoor laiki agorai track the seasons closely, what is piled high is what is in season and cheap.",
	},
];

// ---------------------------------------------------------------------------
// Markets
// ---------------------------------------------------------------------------

export const FARMERS_MARKETS: ReadonlyArray<FarmersMarket> = [
	// ── Limassol ──────────────────────────────────────────────────────────────
	{
		name: "Limassol Municipal Market (Agora)",
		city: "Limassol",
		location: "Saripolou Square / Kanari Street, Old Town",
		dayOfWeek: "Monday to Saturday",
		days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
		hours: "06:00 to 15:00 (check with Limassol Municipality)",
		produces: ["vegetables", "fruit", "olives", "halloumi", "herbs", "eggs"],
		why: "The historic covered municipal market in the heart of Limassol's Old Town. A permanent structure housing dedicated stalls for produce, dairy, meat, and deli goods. Excellent for fresh halloumi direct from village producers and a wide range of local herbs.",
		parkingNotes:
			"Street parking on nearby side streets; Anexartisias St car park is 5-minute walk.",
	},
	{
		name: "Limassol Laiki Agora (Germasogeia)",
		city: "Limassol",
		location: "Germasogeia, east Limassol",
		dayOfWeek: "Saturday",
		address: "Regainas 2, Germasogeia",
		hours: "06:00 to 13:00",
		produces: ["fruit", "vegetables", "local bread", "herbs", "dried legumes"],
		why: "Serving the expat-heavy eastern suburbs of Limassol. Good range of produce with a mix of Cypriot growers and small vendors. Saturday timing makes it the most accessible market for working families.",
		parkingNotes: "Dedicated market car park available nearby.",
	},

	// ── Larnaca ───────────────────────────────────────────────────────────────
	{
		name: "Larnaca Municipal Market",
		city: "Larnaca",
		location: "Larnaca centre (the rebuilt market by Zouhouri)",
		dayOfWeek: "Monday to Saturday",
		days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
		hours:
			"07:00 to 19:00 (to 18:00 Nov to Feb); open-air farmers' market Saturday 06:00 to 13:30",
		produces: ["vegetables", "fruit", "fish", "olives", "halloumi", "herbs"],
		why: "Larnaca's covered municipal market, rebuilt and reopened in the town centre. The fish section is good. Also excellent for fresh herbs and village produce.",
		parkingNotes:
			"On-street parking on Ermou Street; early morning has reasonable availability.",
	},

	// ── Paphos ────────────────────────────────────────────────────────────────
	{
		name: "Paphos Municipal Market",
		city: "Paphos",
		location: "Agoras Street, Paphos old town (Ktima)",
		dayOfWeek: "Monday to Saturday",
		days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
		hours: "Morning to early afternoon (check with Paphos Municipality)",
		produces: [
			"vegetables",
			"fruit",
			"halloumi",
			"anari cheese",
			"village bread",
			"olives",
		],
		why: "The main covered market in Paphos, in the old town (Ktima) by Kennedy Square. Good mix of Paphos region produce: the district produces excellent citrus, almonds, and carobs. Village producers often sell their own halloumi here.",
	},
	{
		name: "Strovolos Public Market",
		city: "Nicosia",
		location: "Covered GSP stadium parking area, Strovolos",
		dayOfWeek: "Friday",
		hours:
			"From 06:00; closes 19:00 (winter), 20:00 (spring and autumn), 20:30 (summer)",
	},
	{
		name: "Central Municipal Market",
		city: "Nicosia",
		location: "Old Town Hall market, Nicosia",
		dayOfWeek: "Daily",
		days: [
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday",
			"Sunday",
		],
		why: "Busiest on Saturdays. Opening hours are not published; check with Nicosia Municipality.",
	},
	{
		name: "Deryneia Farmers' Market",
		city: "Famagusta",
		location: "Protaras Avenue, Deryneia (Paralimni-Deryneia municipality)",
		address: "Protaras Avenue 243, Paralimni 5290",
		dayOfWeek: "Saturday",
		hours: "07:00 to 13:00",
		why: "The farmers' market of the Paralimni-Deryneia area, the nearest weekly market for Ayia Napa, Protaras and Paralimni. Stalls are mostly local growers. Based on news reports; confirm the schedule with the municipality.",
	},
];

// ---------------------------------------------------------------------------
// FAQ (rendered on the page and as FAQPage JSON-LD)
// ---------------------------------------------------------------------------

export const MARKET_FAQ: ReadonlyArray<{ question: string; answer: string }> = [
	{
		question: "Where is the nearest farmers market near me in Cyprus?",
		answer:
			"In Nicosia go to the Central Municipal Market or the Friday Strovolos Public Market. In Limassol use the Municipal Market (Monday to Saturday) or the Saturday market in Germasogeia. In Larnaca and Paphos the municipal markets run Monday to Saturday. Near Ayia Napa and Protaras the Deryneia market runs on Saturdays.",
	},
	{
		question: "Which days are markets open in Cyprus?",
		answer:
			"The municipal markets in Limassol, Larnaca and Paphos are open Monday to Saturday. Weekly markets are on Fridays in Strovolos (Nicosia) and on Saturdays in Germasogeia (Limassol), Larnaca (open-air farmers' market) and Deryneia. Use the day filter above to see what is open today.",
	},
	{
		question: "What time do Cyprus markets open?",
		answer:
			"Most markets start early, from about 06:00 to 07:00, and the best produce goes by 09:00. Closing times vary by market and season: for example Strovolos closes at 19:00 in winter and 20:30 in summer, and the Saturday markets in Germasogeia and Deryneia close around 13:00.",
	},
	{
		question: "Do Cyprus markets take cards?",
		answer:
			"Most stalls at weekly markets are cash only. A few vendors in the larger municipal markets accept cards, so bring small notes.",
	},
	{
		question: "Is there a farmers market in Famagusta district?",
		answer:
			"Yes. The Deryneia farmers' market near Paralimni, Protaras and Ayia Napa runs on Saturdays from 07:00 to 13:00. The town of Famagusta itself is not accessible from the Republic-controlled area.",
	},
	{
		question: "When is the best produce in season in Cyprus?",
		answer:
			"Tomatoes, courgettes, peppers and watermelons peak June to September, citrus from November to February, strawberries February to April and table grapes August to October.",
	},
];

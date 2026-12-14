/**
 * Top blocks for the /guides/, /tools/, /regions/ and /sections/ indexes:
 * an ordered step strip or a set of "Straight answers" rows per page.
 * Every href is an existing static route; every fact is already stated,
 * with its source, on the page it links to.
 */

import { GESY_ANNUAL_CAP, LICENCE_FEE } from "./facts/health-transport";
import {
	eur,
	RENT_MONTH_LABEL,
	RENT_SOURCE_NAME,
	RENTS,
	type RentCity,
	rentMedian,
} from "./facts/rents";
import {
	CORPORATE_TAX_RATE,
	DNV_NET_MONTHLY_INCOME,
	DNV_RENEWAL_MAX_YEARS,
	GESY_RATE,
	MEU1_FEE,
	REDUCED_VAT_VALUE_CAP,
	SI_EMPLOYEE_RATE,
	VAT_REDUCED_RATE,
	VAT_STANDARD_RATE,
} from "./facts/tax";
import {
	HOME_STAGES,
	type HomeAnswer,
	type HomeStage,
	type HomeStep,
} from "./home-steps";
import { LISTINGS } from "./listingsData";

export type IndexBlock<T> = {
	id: string;
	heading: string;
	subtitle: string;
	items: ReadonlyArray<T>;
};

const FIRST_30_DAYS = HOME_STAGES.find((s) => s.id === "arrived");
if (!FIRST_30_DAYS) throw new Error("No first 30 days stage");

/**
 * /guides/: the five guides to read first. The home page's "First 30 days"
 * stage itself, so each guide keeps the same number everywhere it appears.
 */
export const GUIDES_START: IndexBlock<HomeStep> = {
	id: "guides-start",
	heading: "Start here: your first 30 days, in order",
	subtitle:
		"The five things most people sort first after they land, from week 1 to week 4.",
	items: FIRST_30_DAYS.steps,
};

/** Developments the price benchmarker compares against. */
const LISTED_DEVELOPMENTS = LISTINGS.length;

const pct = (rate: number) => `${Number((rate * 100).toFixed(2))}%`;

/** /tools/: common questions, each answered by one tool. */
export const TOOLS_ANSWERS: IndexBlock<HomeAnswer> = {
	id: "tools-answers",
	heading: "Straight answers",
	subtitle:
		"Common questions, answered in one line. Each opens the tool that works it out for you.",
	items: [
		{
			question: "How many days make me tax resident?",
			answer: "183 days",
			detail: "Or 60, under the 60-day rule",
			source: "Tax Department",
			href: "/tools/tax-residency-tracker/",
		},
		{
			question: "How much social insurance comes off my pay?",
			answer: pct(SI_EMPLOYEE_RATE),
			detail: `Plus ${pct(GESY_RATE)} for GeSY, as an employee in 2026`,
			source: "Social Insurance Services",
			href: "/tools/social-insurance-calculator/",
		},
		{
			question: "What income does the Digital Nomad Visa need?",
			answer: eur(DNV_NET_MONTHLY_INCOME),
			detail: "Net a month, after tax and contributions",
			source: "Migration Department",
			href: "/tools/visa-pathway-finder/",
		},
		{
			question: "How much VAT is on a new home?",
			answer: pct(VAT_REDUCED_RATE),
			detail: `On a main home, up to ${eur(REDUCED_VAT_VALUE_CAP)}; ${pct(VAT_STANDARD_RATE)} above`,
			source: "Tax Department, Circular 11/2023",
			href: "/tools/rent-vs-buy-calculator/",
		},
	],
};

/**
 * /tools/ cards: one headline figure per tool (with a short label), from
 * lib/facts or stated on the tool page itself. Counts of entries in a tool's
 * own list (treaties, grants, schools, areas, deadlines) mirror that list;
 * update them together. Keyed by tool href.
 */
export type ToolHeadline = { figure: string; label: string };

export const TOOL_HEADLINES: Readonly<Record<string, ToolHeadline>> = {
	// Property
	"/tools/rent-vs-buy-calculator/": {
		figure: `${pct(VAT_REDUCED_RATE)} VAT`,
		label: `On a new main home, up to ${eur(REDUCED_VAT_VALUE_CAP)}`,
	},
	"/tools/mortgage-calculator/": {
		figure: "70% LTV",
		label: "Most a non-resident can borrow",
	},
	"/tools/rental-yield-calculator/": {
		figure: "15 years",
		label: "Longest return period modelled",
	},
	"/tools/development-comparison/": {
		figure: "3 at once",
		label: "New builds side by side",
	},
	"/tools/price-benchmarker/": {
		figure: `${LISTED_DEVELOPMENTS} developments`,
		label: "Asking prices to compare against",
	},
	// Moving here
	"/tools/city-comparison/": {
		figure: "10 metrics",
		label: "Limassol, Paphos, Larnaca, Ayia Napa",
	},
	"/tools/visa-pathway-finder/": {
		figure: eur(DNV_NET_MONTHLY_INCOME),
		label: "Net a month for the Digital Nomad Visa",
	},
	"/tools/country-comparison/": {
		figure: "35%",
		label: "Top income tax rate in Cyprus",
	},
	"/tools/relocation-checklist/": {
		figure: "4 phases",
		label: "From planning to settling in",
	},
	"/tools/tax-savings-calculator/": {
		figure: "0%",
		label: "SDC on dividends for a non-dom",
	},
	"/tools/relocation-cost-calculator/": {
		figure: "10%",
		label: "Contingency added to every estimate",
	},
	"/tools/pet-import-checklist/": {
		figure: "3 months",
		label: "Wait after the rabies titre test",
	},
	// Money and paperwork
	"/tools/meu1-tracker/": {
		figure: eur(MEU1_FEE),
		label: "MEU1 application fee",
	},
	"/tools/tax-residency-tracker/": {
		figure: "183 days",
		label: "Or 60, under the 60-day rule",
	},
	"/tools/social-insurance-calculator/": {
		figure: pct(SI_EMPLOYEE_RATE),
		label: "Employee social insurance, 2026",
	},
	"/tools/banking-fee-comparison/": {
		figure: "5 banks",
		label: "Fees and features side by side",
	},
	"/tools/tax-filing-calendar/": {
		figure: "6 deadlines",
		label: "Individual and company, by month",
	},
	"/tools/double-tax-treaty-finder/": {
		figure: "56 countries",
		label: "Treaty status for each",
	},
	"/tools/sole-trader-vs-ltd/": {
		figure: pct(CORPORATE_TAX_RATE),
		label: "Corporate tax on Ltd profits",
	},
	"/tools/grants-finder/": {
		figure: "15 programmes",
		label: "Grants and incentives listed",
	},
	"/tools/visa-renewal-reminder/": {
		figure: `${DNV_RENEWAL_MAX_YEARS} years`,
		label: "Longest Digital Nomad Visa renewal",
	},
	"/tools/budget-builder/": {
		figure: "4 cities",
		label: "Costs by household and lifestyle",
	},
	// Health
	"/tools/health-insurance-comparison/": {
		figure: eur(GESY_ANNUAL_CAP),
		label: "GeSY co-payment cap a year",
	},
	// Getting around
	"/tools/drivers-licence-exchange/": {
		figure: eur(LICENCE_FEE),
		label: "Fee to exchange a licence",
	},
	"/tools/flight-connectivity/": {
		figure: "40+ routes",
		label: "Direct from Larnaca and Paphos",
	},
	// Community and leisure
	"/tools/events-calendar/": {
		figure: "30+ events",
		label: "Festivals across 12 months",
	},
	"/tools/weather-climate/": { figure: "340+", label: "Sunny days a year" },
	// Home and bills
	"/tools/isp-comparison/": {
		figure: "4 providers",
		label: "Cyta, Epic, Primetel, Cablenet",
	},
	"/tools/neighbourhood-explorer/": {
		figure: "17 areas",
		label: "Neighbourhoods to filter and compare",
	},
	"/tools/rental-price-trends/": {
		figure: rentMedian("Limassol", 2),
		label: "Two-bed median asking rent, Limassol",
	},
	// Family and schools
	"/tools/school-finder/": {
		figure: "6 schools",
		label: "International schools compared",
	},
};

const RENT_CITY: Record<string, RentCity> = {
	paphos: "Paphos",
	limassol: "Limassol",
	larnaca: "Larnaca",
	"ayia-napa": "Ayia Napa",
};

/** /regions/ header: two-bed median asking rent per district, then Nicosia. */
export const CITY_FIGURES = (() => {
	const cities = ["limassol", "paphos", "larnaca", "ayia-napa"] as const;
	const names = {
		limassol: "Limassol",
		paphos: "Paphos",
		larnaca: "Larnaca",
		"ayia-napa": "Ayia Napa",
	} as const;
	const top = Math.max(...cities.map((c) => RENTS[RENT_CITY[c]][2].median));
	return {
		title: "Two-bed rent a month",
		figures: [
			...cities.map((c) => ({
				value: rentMedian(RENT_CITY[c], 2),
				label: names[c],
				href: `/regions/${c}/`,
				share: RENTS[RENT_CITY[c]][2].median / top,
			})),
			{
				value: "n/a",
				label: "Nicosia (no rent sample yet)",
				href: "/regions/nicosia/",
			},
		],
		source: `Median asking rent, ${RENT_SOURCE_NAME}, ${RENT_MONTH_LABEL}.`,
	};
})();

/** /sections/: who you will need, in the order most people need them. */
export const SECTIONS_ORDER: IndexBlock<HomeStep> = {
	id: "sections-order",
	heading: "Who you will need, in order",
	subtitle: "The five directories most people use in their first months.",
	items: [
		{
			title: "An immigration lawyer",
			short: "Immigration lawyer",
			note: "For visas, work permits and residence by investment.",
			when: "3 months out",
			href: "/sections/immigration-lawyers/",
		},
		{
			title: "People who moved before you",
			short: "Expat groups",
			note: "Expat clubs and groups that answer the questions guides miss.",
			when: "Week 1",
			href: "/sections/expat-communities/",
		},
		{
			title: "A plumber, electrician or cleaner",
			short: "Home services",
			note: "Home services in Limassol, Paphos and Larnaca.",
			when: "Week 2",
			href: "/sections/home-services/",
		},
		{
			title: "An English-speaking doctor",
			short: "A doctor",
			note: "Specialists with GeSY status and private prices.",
			when: "Week 3",
			href: "/sections/specialist-doctors/",
		},
		{
			title: "An accountant",
			short: "An accountant",
			note: "ICPAC-registered, used to expat and company filings.",
			when: "First tax year",
			href: "/sections/accountants/",
		},
	],
};

/** Directory pages for owners: buying, letting and managing a property. */
export const OWNER_ORDER: IndexBlock<HomeStep> = {
	id: "owner-order",
	heading: "Owning a property here, in order",
	subtitle: "From checking the numbers to your first tax return on the rent.",
	items: [
		{
			title: "Check the rental yield",
			short: "Rental yield",
			note: "Rent, costs and tax against the price you would pay.",
			when: "Before you buy",
			href: "/tools/rental-yield-calculator/",
		},
		{
			title: "A property lawyer",
			short: "Property lawyer",
			note: "Checks the title and the contract before you sign.",
			when: "Before you sign",
			href: "/sections/property-lawyers/",
		},
		{
			title: "A property manager",
			short: "Property manager",
			note: "Tenants or guests, rent and repairs while you are away.",
			when: "Before you let",
			href: "/sections/property-management/",
		},
		{
			title: "The rules for short-term lets",
			short: "Short-let rules",
			note: "Deputy Ministry of Tourism registration before the first guest.",
			when: "Before the first guest",
			href: "/guides/airbnb-short-term-rental-cyprus/",
		},
		{
			title: "Tax on your rental income",
			short: "Rental income tax",
			note: "What you declare, what you can deduct and when.",
			when: "First tax year",
			href: "/guides/rental-income-tax-cyprus/",
		},
	],
};

const STAGE_PHRASE: Record<HomeStage["id"], string> = {
	planning: "before you move",
	arrived: "your first 30 days",
	settled: "living here",
};

export type StepSequence = {
	steps: ReadonlyArray<HomeStep>;
	label: string;
	/** Name on card tags, e.g. "Before you move". */
	short?: string;
};

const STAGE_SHORT: Record<HomeStage["id"], string> = {
	planning: "Before you move",
	arrived: "First 30 days",
	settled: "Living here",
};

/**
 * Every numbered sequence on the site. A page appears in at most one of them
 * (checked below, so the build fails otherwise), so its step number is the
 * same everywhere.
 */
export const STEP_SEQUENCES: ReadonlyArray<StepSequence> = [
	...HOME_STAGES.map((s) => ({
		steps: s.steps,
		label: STAGE_PHRASE[s.id],
		short: STAGE_SHORT[s.id],
	})),
	{
		steps: SECTIONS_ORDER.items,
		label: "the directories most people need",
		short: "Who you will need",
	},
	{
		steps: OWNER_ORDER.items,
		label: "owning a property here",
		short: "Owning property",
	},
];

{
	const seen = new Set<string>();
	for (const q of STEP_SEQUENCES)
		for (const x of q.steps) {
			if (seen.has(x.href))
				throw new Error(`${x.href} is in two step sequences`);
			seen.add(x.href);
		}
}

/** The sequence a page belongs to, or `fallback` when it is in none. */
export function stepsFor(href: string, fallback: StepSequence): StepSequence {
	return (
		STEP_SEQUENCES.find((q) => q.steps.some((x) => x.href === href)) ?? fallback
	);
}

/** The ordered steps a guide belongs to, or the first 30 days to start with. */
export function guideSteps(href: string): StepSequence {
	return stepsFor(href, {
		steps: GUIDES_START.items,
		label: STAGE_PHRASE.arrived,
	});
}

/**
 * Pages outside every sequence that help with one step: tool and city pages
 * point at the step they serve (page href -> step href).
 */
const SERVES_STEP: Readonly<Record<string, string>> = {
	"/tools/visa-pathway-finder/": "/guides/residency-and-visas/",
	"/tools/city-comparison/": "/guides/best-areas-to-live-cyprus/",
	"/tools/neighbourhood-explorer/": "/guides/best-areas-to-live-cyprus/",
	"/tools/meu1-tracker/": "/guides/yellow-slip-meu1-guide/",
	"/tools/banking-fee-comparison/": "/guides/banking-in-cyprus/",
	"/tools/health-insurance-comparison/": "/guides/gesy-registration-guide/",
	"/tools/drivers-licence-exchange/": "/guides/driving-licence-conversion/",
	"/tools/tax-filing-calendar/": "/guides/cyprus-tax-deadlines/",
	"/tools/school-finder/": "/guides/schools-in-cyprus/",
	"/tools/isp-comparison/": "/guides/best-internet-providers-cyprus/",
	"/tools/budget-builder/": "/tools/relocation-cost-calculator/",
};

/**
 * Card tag for a page: "Before you move · Step 02" when the page is a step,
 * or when it serves one (SERVES_STEP). Undefined for every other page.
 */
export function stepTag(href: string): string | undefined {
	const target = SERVES_STEP[href] ?? href;
	for (const q of STEP_SEQUENCES) {
		const i = q.steps.findIndex((x) => x.href === target);
		if (i >= 0 && q.short)
			return `${q.short} · Step ${String(i + 1).padStart(2, "0")}`;
	}
	return undefined;
}

/** Hub band "start with" links under the intro (guides, tools, cities). */
export const HUB_START_LINKS = {
	guides: {
		title: "Most asked",
		items: [
			{ label: "Taxes for expats", href: "/guides/taxes-for-expats/" },
			{
				label: "Registering for GeSY",
				href: "/guides/gesy-registration-guide/",
			},
			{ label: "Cost of living", href: "/guides/cost-of-living/" },
			{ label: "Banking in Cyprus", href: "/guides/banking-in-cyprus/" },
		],
	},
	tools: {
		title: "Start with",
		items: [
			{
				label: "Relocation cost estimator",
				href: "/tools/relocation-cost-calculator/",
			},
			{ label: "Monthly budget builder", href: "/tools/budget-builder/" },
			{ label: "Visa pathway finder", href: "/tools/visa-pathway-finder/" },
			{ label: "City comparison", href: "/tools/city-comparison/" },
		],
	},
	cities: {
		title: "Compare them",
		items: [
			{ label: "City comparison", href: "/tools/city-comparison/" },
			{
				label: "Neighbourhood explorer",
				href: "/tools/neighbourhood-explorer/",
			},
			{ label: "Rental price trends", href: "/tools/rental-price-trends/" },
			{
				label: "Relocation cost estimator",
				href: "/tools/relocation-cost-calculator/",
			},
		],
	},
} as const;

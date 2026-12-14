/**
 * Top blocks for the /guides/, /tools/, /regions/ and /sections/ indexes:
 * an ordered step strip or a set of "Straight answers" rows per page.
 * Every href is an existing static route; every fact is already stated,
 * with its source, on the page it links to.
 */

import type { IconName } from "@/components/icons/Icon";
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

export type IndexBlock<T> = {
	id: string;
	heading: string;
	subtitle: string;
	items: ReadonlyArray<T>;
};

const ALL_HOME_STEPS = HOME_STAGES.flatMap((s) => s.steps);

function homeStep(href: string): HomeStep {
	const step = ALL_HOME_STEPS.find((s) => s.href === href);
	if (!step) throw new Error(`No home step links to ${href}`);
	return step;
}

/** /guides/: the five guides to read first, from the home page steps. */
export const GUIDES_START: IndexBlock<HomeStep> = {
	id: "guides-start",
	heading: "Start here, in order",
	subtitle: "The five guides most people need first, from planning to week 3.",
	items: [
		"/guides/residency-and-visas/",
		"/guides/best-areas-to-live-cyprus/",
		"/guides/yellow-slip-meu1-guide/",
		"/guides/banking-in-cyprus/",
		"/guides/gesy-registration-guide/",
	].map(homeStep),
};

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
 * /tools/ cards: one headline per tool. A figure (with a short label) where
 * the tool page states one, from lib/facts or the page itself; otherwise a
 * distinct icon. Keyed by tool href.
 */
export type ToolHeadline =
	| { figure: string; label: string }
	| { icon: IconName };

export const TOOL_HEADLINES: Readonly<Record<string, ToolHeadline>> = {
	// Property
	"/tools/rent-vs-buy-calculator/": {
		figure: `${pct(VAT_REDUCED_RATE)} VAT`,
		label: `On a new main home, up to ${eur(REDUCED_VAT_VALUE_CAP)}`,
	},
	"/tools/mortgage-calculator/": { icon: "home" },
	"/tools/rental-yield-calculator/": { icon: "budget" },
	"/tools/development-comparison/": { icon: "building" },
	"/tools/price-benchmarker/": { icon: "search" },
	// Moving here
	"/tools/city-comparison/": { icon: "map" },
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
	"/tools/relocation-cost-calculator/": { icon: "suitcase" },
	"/tools/pet-import-checklist/": { icon: "heart" },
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
	"/tools/tax-filing-calendar/": { icon: "checklist" },
	"/tools/double-tax-treaty-finder/": { icon: "legal" },
	"/tools/sole-trader-vs-ltd/": {
		figure: pct(CORPORATE_TAX_RATE),
		label: "Corporate tax on Ltd profits",
	},
	"/tools/grants-finder/": { icon: "info" },
	"/tools/visa-renewal-reminder/": {
		figure: `${DNV_RENEWAL_MAX_YEARS} years`,
		label: "Longest Digital Nomad Visa renewal",
	},
	"/tools/budget-builder/": { icon: "budget" },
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
	"/tools/flight-connectivity/": { icon: "transport" },
	// Community and leisure
	"/tools/events-calendar/": { icon: "community" },
	"/tools/weather-climate/": { figure: "340+", label: "Sunny days a year" },
	// Home and bills
	"/tools/isp-comparison/": {
		figure: "4 providers",
		label: "Cyta, Epic, Primetel, Cablenet",
	},
	"/tools/neighbourhood-explorer/": { icon: "pin" },
	"/tools/rental-price-trends/": {
		figure: rentMedian("Limassol", 2),
		label: "Two-bed median asking rent, Limassol",
	},
	// Family and schools
	"/tools/school-finder/": { icon: "school" },
};

const RENT_CITY: Record<string, RentCity> = {
	paphos: "Paphos",
	limassol: "Limassol",
	larnaca: "Larnaca",
	"ayia-napa": "Ayia Napa",
};

function cityRent(slug: string, name: string): HomeAnswer {
	const city = RENT_CITY[slug];
	const cell = RENTS[city][2];
	return {
		question: `What does a two-bedroom rent for in ${name}?`,
		answer: rentMedian(city, 2),
		detail: `Median asking rent a month; half between ${eur(cell.p25)} and ${eur(cell.p75)}`,
		source: `${RENT_SOURCE_NAME}, ${RENT_MONTH_LABEL}`,
		href: `/regions/${slug}/`,
	};
}

/** /regions/: one line per city. */
export const REGIONS_ANSWERS: IndexBlock<HomeAnswer> = {
	id: "regions-answers",
	heading: "Each city in one line",
	subtitle:
		"Asking rents for a two-bedroom flat, district by district. Agreed rents are often lower.",
	items: [
		cityRent("limassol", "Limassol"),
		cityRent("paphos", "Paphos"),
		cityRent("larnaca", "Larnaca"),
		cityRent("ayia-napa", "Ayia Napa"),
		{
			question: "What does a bus ride cost in Nicosia?",
			answer: "€2.00",
			detail: "A single on a Motion card, or €2.70 cash",
			source: "Cyprus Public Transport",
			href: "/regions/nicosia/",
		},
	],
};

/** /sections/: who you will need, in the order most people need them. */
export const SECTIONS_ORDER: IndexBlock<HomeStep> = {
	id: "sections-order",
	heading: "Who you will need, in order",
	subtitle: "The five directories most people use in their first months.",
	items: [
		{
			title: "An immigration lawyer",
			note: "For visas, work permits and residence by investment.",
			when: "3 months out",
			href: "/sections/immigration-lawyers/",
		},
		{
			title: "A rental agent or landlord",
			note: "Rental areas in all four cities, with asking rents.",
			when: "6 weeks out",
			href: "/sections/long-term-rentals/",
		},
		{
			title: "A plumber, electrician or cleaner",
			note: "Home services in Limassol, Paphos and Larnaca.",
			when: "Week 2",
			href: "/sections/home-services/",
		},
		{
			title: "An English-speaking doctor",
			note: "Specialists with GeSY status and private prices.",
			when: "Week 3",
			href: "/sections/specialist-doctors/",
		},
		{
			title: "An accountant",
			note: "ICPAC-registered, used to expat and company filings.",
			when: "First tax year",
			href: "/sections/accountants/",
		},
	],
};

const STAGE_PHRASE: Record<HomeStage["id"], string> = {
	planning: "before you move",
	arrived: "your first 30 days",
	settled: "living here",
};

/** The ordered steps a guide belongs to (a home page stage), or the five to start with. */
export function guideSteps(href: string): {
	steps: ReadonlyArray<HomeStep>;
	label: string;
} {
	const stage = HOME_STAGES.find((s) => s.steps.some((x) => x.href === href));
	return stage
		? { steps: stage.steps, label: STAGE_PHRASE[stage.id] }
		: { steps: GUIDES_START.items, label: "the first five guides" };
}

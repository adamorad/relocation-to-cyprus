/**
 * Top blocks for the /guides/, /tools/, /regions/ and /sections/ indexes:
 * an ordered step strip or a set of "Straight answers" rows per page.
 * Every href is an existing static route; every fact is already stated,
 * with its source, on the page it links to.
 */

import {
	eur,
	RENT_MONTH_LABEL,
	RENT_SOURCE_NAME,
	RENTS,
	type RentCity,
	rentMedian,
} from "./facts/rents";
import { GESY_RATE, SI_EMPLOYEE_RATE } from "./facts/tax";
import { HOME_STAGES, type HomeAnswer, type HomeStep } from "./home-steps";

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
			question: "What will a month cost?",
			answer: "Pick a city",
			detail: "Add your household and lifestyle, get a monthly budget",
			source: `${RENT_SOURCE_NAME} rents, ${RENT_MONTH_LABEL}`,
			href: "/tools/budget-builder/",
		},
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
			question: "Which visa route is mine?",
			answer: "2 questions",
			detail: "EU registration, Digital Nomad Visa or residency by investment",
			source: "Migration Department",
			href: "/tools/visa-pathway-finder/",
		},
	],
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

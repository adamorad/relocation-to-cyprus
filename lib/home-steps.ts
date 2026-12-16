/**
 * Homepage "Step by step" panel and "Straight answers" rows.
 * Every href is an existing static route; every fact is already stated,
 * with its source, on the page it links to.
 */

export type HomeStep = {
	title: string;
	/** Two or three words for the step strip (StepBar), so no chip is cut off. */
	short?: string;
	note: string;
	when: string;
	href: string;
};

export type HomeStage = {
	id: "planning" | "arrived" | "settled";
	label: string;
	heading: string;
	cta: { label: string; href: string };
	steps: ReadonlyArray<HomeStep>;
};

export const HOME_STEPS_INTRO = {
	headline: "Moving to Cyprus, one step at a time.",
	lead: "Tell us where you are. We show the next five things to sort, in order, with a guide for each.",
	tabsLabel: "Where are you in your move?",
} as const;

export const HOME_STAGES: ReadonlyArray<HomeStage> = [
	{
		id: "planning",
		label: "Still planning",
		heading: "Before you move, in order",
		cta: { label: "Read the moving guide", href: "/moving-to-cyprus/" },
		steps: [
			{
				title: "Pick the right residence route",
				short: "Residence route",
				note: "EU citizens register after they arrive. Most others need a permit first.",
				when: "3 months out",
				href: "/guides/residency-and-visas/",
			},
			{
				title: "Choose an area that fits your work and school run",
				short: "Choose an area",
				note: "Rents, schools and commutes, area by area.",
				when: "2 months out",
				href: "/guides/best-areas-to-live-cyprus/",
			},
			{
				title: "Work out what a month will cost",
				short: "Monthly costs",
				note: "Rent, bills, food and transport for your household.",
				when: "2 months out",
				href: "/tools/relocation-cost-calculator/",
			},
			{
				title: "Line up a long-term rental",
				short: "Find a rental",
				note: "Agents and landlords that let for a year or more.",
				when: "6 weeks out",
				href: "/sections/long-term-rentals/",
			},
			{
				title: "Plan your first week without a car",
				short: "Getting around",
				note: "Airport transfers, intercity coaches and city buses.",
				when: "1 week out",
				href: "/guides/getting-around-cyprus-no-car/",
			},
		],
	},
	{
		id: "arrived",
		label: "First 30 days",
		heading: "Your first 30 days, in order",
		cta: {
			label: "Open the full checklist",
			href: "/guides/moving-to-cyprus-checklist/",
		},
		steps: [
			{
				title: "Register and get your residence paper",
				short: "Residence",
				note: "EU citizens staying over three months need the Yellow Slip (MEU1).",
				when: "Week 1",
				href: "/guides/yellow-slip-meu1-guide/",
			},
			{
				title: "Open a bank account",
				short: "Bank account",
				note: "What each bank asks for, and how the fees compare.",
				when: "Week 1",
				href: "/guides/banking-in-cyprus/",
			},
			{
				title: "Switch on electricity, water and internet",
				short: "Utilities",
				note: "Who to call for each, and what to bring.",
				when: "Week 2",
				href: "/guides/utilities-setup-guide/",
			},
			{
				title: "Register with GeSY and choose a doctor",
				short: "GeSY doctor",
				note: "Cover depends on legal residence, not nationality alone.",
				when: "Week 3",
				href: "/guides/gesy-registration-guide/",
			},
			{
				title: "Check whether your driving licence needs changing",
				short: "Driving licence",
				note: "EU licences stay valid. Most others are exchanged after you become resident.",
				when: "Week 4",
				href: "/guides/driving-licence-conversion/",
			},
		],
	},
	{
		id: "settled",
		label: "Living here",
		heading: "Once you are settled",
		cta: { label: "Browse every guide", href: "/guides/" },
		steps: [
			{
				title: "Count your tax residency days",
				short: "Tax residency days",
				note: "The 183-day and 60-day rules, tracked for you.",
				when: "All year",
				href: "/tools/tax-residency-tracker/",
			},
			{
				title: "File your tax return on time",
				short: "Tax return",
				note: "Deadlines for employees and the self-employed.",
				when: "Each year",
				href: "/guides/cyprus-tax-deadlines/",
			},
			{
				title: "Find a school or nursery",
				short: "School or nursery",
				note: "Public, private and international schools compared.",
				when: "Before term",
				href: "/guides/schools-in-cyprus/",
			},
			{
				title: "Get faster or cheaper internet",
				short: "Better internet",
				note: "Four providers compared on speed and coverage.",
				when: "Any time",
				href: "/guides/best-internet-providers-cyprus/",
			},
			{
				title: "Meet people near you",
				short: "Meet people",
				note: "Local WhatsApp and Telegram groups, by town.",
				when: "Any time",
				href: "/guides/cyprus-whatsapp-telegram-groups/",
			},
			{
				title: "Join a sporting club in Cyprus",
				short: "Sporting clubs",
				note: "Tennis, padel, golf, sailing and more, by city.",
				when: "Any time",
				href: "/sections/sports-clubs/",
			},
		],
	},
];

export const HOME_DEFAULT_STAGE: HomeStage["id"] = "arrived";

export type HomeAnswer = {
	question: string;
	answer: string;
	detail: string;
	source: string;
	href: string;
};

export const HOME_ANSWERS_HEADING = "Straight answers";
export const HOME_ANSWERS_SUBTITLE =
	"The questions people ask us most, answered in one line. Each links to the full guide and its sources.";

export const HOME_ANSWERS: ReadonlyArray<HomeAnswer> = [
	{
		question: "What number do I call in an emergency?",
		answer: "112",
		detail: "Ambulance, fire and police, free from any phone",
		source: "Emergency services guide",
		href: "/guides/emergency-services-guide/",
	},
	{
		question: "Do EU citizens need to register?",
		answer: "Yes",
		detail: "The Yellow Slip, if you stay over three months",
		source: "Migration Department",
		href: "/guides/yellow-slip-meu1-guide/",
	},
	{
		question: "Can I keep my EU driving licence?",
		answer: "Yes",
		detail: "No exchange needed",
		source: "Road Transport Department",
		href: "/guides/driving-licence-conversion/",
	},
	{
		question: "Am I covered by GeSY?",
		answer: "It depends",
		detail: "On legal residence, not nationality alone",
		source: "Health Insurance Organisation",
		href: "/guides/gesy-registration-guide/",
	},
	{
		question: "Which home internet is fastest?",
		answer: "105.9 Mbps",
		detail: "Cablenet's average download",
		source: "Speedchecker test, Jan to Apr 2025",
		href: "/tools/isp-comparison/",
	},
	{
		question: "What do holiday-let managers charge?",
		answer: "10 to 25%",
		detail: "Of booking income, where a fee is published",
		source: "Managers' own price pages",
		href: "/sections/property-management/",
	},
	{
		question: "What does a sporting club in Cyprus cost?",
		answer: "EUR 200 to 2,500",
		detail: "A year, from cricket to golf, approximate",
		source: "Sporting clubs in Cyprus directory",
		href: "/sections/sports-clubs/",
	},
];

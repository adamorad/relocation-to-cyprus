export type ToolEntry = {
	href: string;
	title: string;
	description: string;
	/** Card line on /tools/, short enough for two lines on a 3-up card. */
	summary: string;
	category: string;
};

export const TOOLS: ReadonlyArray<ToolEntry> = [
	{
		href: "/tools/rent-vs-buy-calculator/",
		title: "Rent vs Buy Calculator",
		description:
			"Compare the true total cost of renting versus buying in Cyprus over your time horizon, accounting for mortgage payments, property appreciation, and the opportunity cost of your down payment.",
		summary:
			"Total cost of renting against buying over the years you plan to stay.",
		category: "Property & Rent",
	},
	{
		href: "/tools/city-comparison/",
		title: "City Comparison",
		description:
			"Side-by-side comparison of Limassol, Paphos, Larnaca, and Ayia Napa across 10 metrics including rent, property prices, schools, nightlife, and cost of living.",
		summary:
			"Four cities side by side on rent, schools and costs.",
		category: "Location & Living",
	},
	{
		href: "/tools/meu1-tracker/",
		title: "MEU1 Registration Tracker",
		description:
			"An interactive step-by-step checklist for EU citizens registering their residence in Cyprus. Track your progress through all required documents and appointments.",
		summary:
			"Every document and appointment for EU residence, ticked off.",
		category: "Visa & Residency",
	},
	{
		href: "/tools/visa-pathway-finder/",
		title: "Visa Pathway Finder",
		description:
			"Answer two questions to find your recommended Cyprus visa or registration route. Covers EU citizens, Digital Nomad Visa, Permanent Residency by Investment, work permits, and more.",
		summary: "Answer two questions to find your visa or registration route.",
		category: "Visa & Residency",
	},
	{
		href: "/tools/tax-residency-tracker/",
		title: "Cyprus 60-Day Tax Residency Planner",
		description:
			"Check whether you qualify for Cyprus tax residency under the 183-day rule or the 60-day rule. See which conditions pass or fail in real time.",
		summary: "Check the 183-day and 60-day rules against your own days.",
		category: "Tax & Contributions",
	},
	{
		href: "/tools/social-insurance-calculator/",
		title: "Cyprus Social Insurance Calculator",
		description:
			"Calculate your Social Insurance and GeSY contributions based on the 2026 contribution rates. Full breakdown for employed and self-employed, including employer contributions.",
		summary:
			"Social insurance and GeSY on your pay, employed or self-employed.",
		category: "Tax & Contributions",
	},
	{
		href: "/tools/banking-fee-comparison/",
		title: "Cyprus Banking Fee Comparison",
		description:
			"Compare fees and features across Bank of Cyprus, Hellenic Bank, AstroBank, Revolut, and Wise. Highlights the best value in each category.",
		summary:
			"Fees and features at five banks, with the best value in each area.",
		category: "Cost & Budget",
	},
	{
		href: "/tools/tax-filing-calendar/",
		title: "Cyprus Annual Tax Filing Calendar",
		description:
			"All key Cyprus tax deadlines in a monthly view. Colour-coded by urgency. Filter by individual or company. Current month highlighted.",
		summary: "Every key tax deadline by month, for individuals and companies.",
		category: "Tax & Contributions",
	},
	{
		href: "/tools/double-tax-treaty-finder/",
		title: "Double Tax Treaty Finder",
		description:
			"Check whether Cyprus has a tax treaty with your home country and what it means for your income, dividends, interest, and capital gains.",
		summary:
			"Whether your country has a tax treaty with Cyprus.",
		category: "Tax & Contributions",
	},
	{
		href: "/tools/sole-trader-vs-ltd/",
		title: "Sole Trader vs Ltd",
		description:
			"Compare take-home pay as a Cyprus sole trader versus a Cyprus Ltd, then estimate the one-time and annual costs of setting up and running a limited company, two tools in one.",
		summary:
			"Take-home pay as a sole trader against a Ltd.",
		category: "Work & Business",
	},
	{
		href: "/tools/grants-finder/",
		title: "Cyprus Grants & Incentives Finder",
		description:
			"Find available grants, subsidies, and incentives for businesses, startups, and individuals relocating or investing in Cyprus.",
		summary: "Grants and incentives for businesses and startups.",
		category: "Work & Business",
	},
	{
		href: "/tools/health-insurance-comparison/",
		title: "Cyprus Health Insurance Comparison",
		description:
			"Compare private health insurance plans in Cyprus by coverage, premium, deductible, and network. Understand what GeSY covers versus what requires top-up insurance.",
		summary:
			"Private plans by cover and premium, and what GeSY already covers.",
		category: "Cost & Budget",
	},
	{
		href: "/tools/flight-connectivity/",
		title: "Cyprus Flight Connectivity",
		description:
			"Explore 40+ direct routes from Larnaca (LCA) and Paphos (PFO) airports. Search by destination, filter by airport and season. See airlines, flight times, and frequency at a glance.",
		summary: "Direct routes, airlines and seasons from both Cyprus airports.",
		category: "Location & Living",
	},
	{
		href: "/tools/events-calendar/",
		title: "Cyprus Annual Events & Festivals",
		description:
			"30+ annual festivals and cultural events across Cyprus in a 12-month calendar. Filter by type (carnival, wine, music, religious) or city. Highlights: Limassol Carnival, Kataklysmos, and Wine Festival.",
		summary:
			"Carnival, wine, music and religious festivals, by month and city.",
		category: "Trackers & Calendars",
	},
	{
		href: "/tools/isp-comparison/",
		title: "Internet & Mobile Provider Comparison",
		description:
			"Compare home broadband (Cyta, Epic, Primetel, Cablenet) and mobile carriers by technology, with links to each provider's current plans.",
		summary: "Home broadband and mobile providers, with measured speeds.",
		category: "Cost & Budget",
	},
	{
		href: "/tools/visa-renewal-reminder/",
		title: "Visa & Document Renewal Reminder",
		description:
			"Track expiry dates for your ARC, passport, visa, health insurance, and driving licence. Colour-coded alerts at 30 and 90 days. Stores data in your browser, nothing sent to a server.",
		summary: "Expiry dates for your permits and licences, with early alerts.",
		category: "Visa & Residency",
	},
	{
		href: "/tools/mortgage-calculator/",
		title: "Mortgage Calculator",
		description:
			"Calculate monthly payments, total interest, and an amortization schedule for a Cyprus property purchase. Covers standard LTV limits for residents and non-residents.",
		summary: "Monthly payment, total interest and a full repayment schedule.",
		category: "Property & Rent",
	},
	{
		href: "/tools/budget-builder/",
		title: "Monthly Budget Builder",
		description:
			"Estimate your monthly living costs in Cyprus by city, household size, and lifestyle. Covers rent, groceries, dining, transport, utilities, and entertainment.",
		summary: "Monthly living costs by city, household size and lifestyle.",
		category: "Cost & Budget",
	},
	{
		href: "/tools/country-comparison/",
		title: "Country Comparison",
		description:
			"Compare Cyprus against Portugal, Malta, Greece, Spain and Italy across corporate tax, income tax, special regimes, property prices, cost of living, and visa options.",
		summary:
			"Cyprus against five EU countries on tax and costs.",
		category: "Location & Living",
	},
	{
		href: "/tools/rental-yield-calculator/",
		title: "Rental Yield Calculator",
		description:
			"Calculate gross yield, net yield, annual cash flow, and total return for a Cyprus buy-to-let investment. Includes appreciation and expense modelling over up to 15 years.",
		summary: "Gross and net yield, cash flow and total return on a buy-to-let.",
		category: "Property & Rent",
	},
	{
		href: "/tools/relocation-checklist/",
		title: "Relocation Progress Tracker",
		description:
			"32 tasks covering pre-move planning, arrival week, month one, and settling in. Your progress is saved in your browser.",
		summary: "32 tasks from planning to settling in, saved in your browser.",
		category: "Trackers & Calendars",
	},
	{
		href: "/tools/development-comparison/",
		title: "Development Comparison",
		description:
			"Select up to 3 Cyprus new-build developments and compare them side by side on price, location, specs, developer, and available bedrooms.",
		summary: "Compare new builds on price, location, specs and bedrooms.",
		category: "Property & Rent",
	},
	{
		href: "/tools/price-benchmarker/",
		title: "Property Price Benchmarker",
		description:
			"See how a property's asking price compares to other developments in the same Cyprus city, based on real listings data.",
		summary: "See how an asking price compares with others in the same city.",
		category: "Property & Rent",
	},
	{
		href: "/tools/tax-savings-calculator/",
		title: "Cyprus Tax Savings Calculator",
		description:
			"Compare your current country's income tax burden against Cyprus Standard and Non-Dom regimes. Enter your income, employment type, and country to see your estimated annual tax saving at a glance.",
		summary: "Your tax at home against Cyprus standard and non-dom rules.",
		category: "Tax & Contributions",
	},
	{
		href: "/tools/relocation-cost-calculator/",
		title: "Relocation Cost Estimator",
		description:
			"Calculate your one-time moving costs to Cyprus, flights, shipping containers, car import, pet fees, rental deposits, furnishing, and legal fees. Get a full itemised breakdown with low/midpoint/high ranges and a 10% contingency buffer.",
		summary: "One-time moving costs, itemised, from flights to deposits.",
		category: "Cost & Budget",
	},
	{
		href: "/tools/neighbourhood-explorer/",
		title: "Neighbourhood Explorer",
		description:
			"Explore and compare neighbourhoods across Cyprus cities. Filter by vibe, beach access, expat density, schools, and value for money to find your ideal area.",
		summary: "Filter areas by vibe, beach, schools and value for money.",
		category: "Location & Living",
	},
	{
		href: "/tools/weather-climate/",
		title: "Cyprus Weather & Climate",
		description:
			"Explore Cyprus weather month by month, temperatures, sea warmth, rain days, and UV index. Compare Cyprus climate against London, Amsterdam, Berlin, New York, Toronto, and more.",
		summary:
			"Temperatures, sea warmth and rain by month, against your home city.",
		category: "Location & Living",
	},
	{
		href: "/tools/school-finder/",
		title: "International School Finder",
		description:
			"Find and compare international schools in Cyprus. Filter by city, curriculum (British, IB), and age group to shortlist the right options for your family.",
		summary: "International schools by city, curriculum and age group.",
		category: "Location & Living",
	},
	{
		href: "/tools/pet-import-checklist/",
		title: "Cyprus Pet Import Checklist",
		description:
			"Generate a personalised checklist for importing your dog, cat, bird, or other pet into Cyprus. Covers microchipping, rabies titre tests, health certificates, and arrival procedures based on your pet type and country of origin.",
		summary: "A checklist for your pet: microchip, rabies test and arrival.",
		category: "Location & Living",
	},
	{
		href: "/tools/drivers-licence-exchange/",
		title: "Driver's Licence Exchange",
		description:
			"Find out if you can directly exchange your foreign driving licence in Cyprus or whether you need to take theory and practical tests. Includes costs, required documents, and step-by-step guidance.",
		summary: "Whether you can swap your licence or need to take the tests.",
		category: "Visa & Residency",
	},
	{
		href: "/tools/rental-price-trends/",
		title: "Cyprus Rental Price Trends",
		description:
			"Median asking rents for 1BR, 2BR and 3BR apartments in Limassol, Paphos, Larnaca and Ayia Napa from a dated Bazaraki sample (1 October 2026), with the middle half of listings and sample sizes, plus a separate chart of labelled earlier estimates.",
		summary: "Median asking rents by size and city, from a dated sample.",
		category: "Property & Rent",
	},
];

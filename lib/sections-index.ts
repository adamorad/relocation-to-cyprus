export type SectionEntry = {
	name: string;
	slug: string;
	category: string;
	description: string;
};

export const SECTIONS_INDEX: ReadonlyArray<SectionEntry> = [
	// Property & Housing
	{
		name: "Long-Term Rentals",
		slug: "long-term-rentals",
		category: "Property & Housing",
		description:
			"Rental areas across all four cities, with district asking rents for apartments and links to the main portals.",
	},
	{
		name: "Property Management",
		slug: "property-management",
		category: "Property & Housing",
		description:
			"Licensed property managers for non-resident owners renting out their Cyprus property.",
	},

	{
		name: "Home Services",
		slug: "home-services",
		category: "Property & Housing",
		description:
			"Plumbers, electricians, air conditioning, handyman, locksmiths, pest control, cleaning and key holding in Limassol, Paphos and Larnaca, each checked on its own website.",
	},

	// Legal & Professional
	{
		name: "Property Lawyers",
		slug: "property-lawyers",
		category: "Legal & Professional",
		description:
			"Vetted conveyancing solicitors specialising in foreign buyer transactions.",
	},
	{
		name: "Immigration Lawyers",
		slug: "immigration-lawyers",
		category: "Legal & Professional",
		description:
			"Immigration specialists covering digital nomad visas, PR by investment, and work permits.",
	},
	{
		name: "Tax Law & International Tax Planning",
		slug: "tax-law",
		category: "Legal & Professional",
		description:
			"Tax lawyers and firms in Cyprus handling tax law and international tax planning.",
	},
	{
		name: "Accountants & Tax Advisors",
		slug: "accountants",
		category: "Legal & Professional",
		description:
			"ICPAC-registered accountants with experience in expat non-dom filings and company tax, plus registered office providers.",
	},

	{
		name: "Corporate Services",
		slug: "corporate-services",
		category: "Legal & Professional",
		description:
			"Corporate service providers in Cyprus, with contact details confirmed by each firm.",
	},

	// Services
	{
		name: "Photographers",
		slug: "photographers",
		category: "Services",
		description:
			"Photographers in Cyprus, with contact details confirmed by each business.",
	},

	// Business
	{
		name: "Startup Ecosystem",
		slug: "startup-ecosystem",
		category: "Business",
		description:
			"Co-working spaces, incubators, accelerators, and tech hubs across Cyprus.",
	},
	{
		name: "Coworking Spaces",
		slug: "coworking",
		category: "Business",
		description:
			"Day pass prices, WiFi speeds, and noise levels for 20+ coworking venues island-wide.",
	},

	// Family & Education
	{
		name: "Childcare & Nurseries",
		slug: "childcare-nurseries",
		category: "Family & Education",
		description:
			"Registered nurseries and pre-schools with English instruction across all districts.",
	},
	{
		name: "After-School Activities",
		slug: "after-school-activities",
		category: "Family & Education",
		description:
			"Sports clubs, music academies, language classes, and arts programs for children aged 4 to 18.",
	},
	{
		name: "Summer Camps",
		slug: "summer-camps",
		category: "Family & Education",
		description:
			"Residential and day camps for children, language immersion, sports, STEM, and arts.",
	},

	// Healthcare
	{
		name: "Specialist Doctors",
		slug: "specialist-doctors",
		category: "Healthcare",
		description:
			"English-speaking specialist consultants with GeSY status and private pricing.",
	},
	{
		name: "Mental Health Services",
		slug: "mental-health-services",
		category: "Healthcare",
		description:
			"English-speaking therapists, psychologists, and psychiatrists across Cyprus.",
	},
	{
		name: "Veterinary Services",
		slug: "veterinary-services",
		category: "Healthcare",
		description:
			"English-speaking vet clinics with emergency care and specialist referrals.",
	},

	// Active Living
	{
		name: "Fitness & Wellness Studios",
		slug: "fitness-wellness",
		category: "Active Living",
		description:
			"Gyms, yoga, CrossFit, Pilates, and wellness centres with pricing and language flags.",
	},
	{
		name: "Sports & Recreation Clubs",
		slug: "sports-clubs",
		category: "Active Living",
		description:
			"Tennis, golf, sailing, padel, hiking groups, and more, with membership fees.",
	},
	{
		name: "Laser Tag",
		slug: "laser-tag",
		category: "Active Living",
		description:
			"Laser tag venues in Cyprus, with contact details confirmed by each venue.",
	},
	{
		name: "Bike Shops & Rentals",
		slug: "bike-shops",
		category: "Active Living",
		description:
			"Bike shops and bike rentals in Cyprus, with contact details confirmed by each business.",
	},
	{
		name: "Adventure Activities",
		slug: "adventure-activities",
		category: "Active Living",
		description:
			"Outdoor adventure parks, ropes courses, team-building and similar outdoor activity providers in Cyprus.",
	},

	// Community
	{
		name: "Expat Community Groups",
		slug: "expat-communities",
		category: "Community",
		description:
			"Active Facebook groups, WhatsApp communities, and Meetup events by city and nationality.",
	},
	{
		name: "Cyprus Influencers",
		slug: "cyprus-influencers",
		category: "Community",
		description:
			"Instagram and TikTok accounts about Cyprus: news, places, expat life, language, food and cooking.",
	},
	{
		name: "Religious Services",
		slug: "religious-services",
		category: "Community",
		description:
			"English-language churches, mosques, synagogues, and temples across all districts.",
	},
	{
		name: "Volunteering Opportunities",
		slug: "volunteering",
		category: "Community",
		description:
			"NGOs, animal shelters, environmental groups, and community orgs welcoming expat volunteers.",
	},

	// Arts & Culture
	{
		name: "Art Galleries & Museums",
		slug: "art-culture",
		category: "Arts & Culture",
		description:
			"Galleries, museums, and cultural venues with English signage and exhibition schedules.",
	},
	{
		name: "Wineries & Wine Tourism",
		slug: "wineries",
		category: "Arts & Culture",
		description:
			"Wine-producing villages and tasting rooms across the Troodos foothills.",
	},

	// Food & Drink
	{
		name: "Farmers Markets",
		slug: "farmers-markets",
		category: "Food & Drink",
		description:
			"Municipal and weekly produce markets in Limassol, Larnaca and Paphos, with operating days.",
	},
	{
		name: "International Grocery Stores",
		slug: "international-grocery",
		category: "Food & Drink",
		description:
			"Supermarkets and specialty stores carrying Asian, Middle Eastern, and other international foods.",
	},
	{
		name: "Halal & Kosher Food",
		slug: "halal-kosher",
		category: "Food & Drink",
		description:
			"Halal restaurants and a halal butcher in Limassol, Larnaca, Paphos and Ayia Napa, plus the kosher outlets in Limassol, each checked against a current listing.",
	},
	{
		name: "Where to Eat",
		slug: "food",
		category: "Food & Drink",
		description:
			"Local-favourite cafés, tavernas, grills and sweet shops in four cities, by meal and price band.",
	},
	{
		name: "Supermarkets & Markets",
		slug: "shopping",
		category: "Food & Drink",
		description:
			"Supermarket chains by budget, municipal markets with opening days, and each city's main mall.",
	},
];

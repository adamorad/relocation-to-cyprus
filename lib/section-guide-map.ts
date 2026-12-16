/**
 * The one reviewed map from each directory section (/sections/<slug>/) to the
 * guide(s) that cover the same topic. Only real matches are listed; a section
 * with no matching guide is listed explicitly as `[]` (none), so a new section
 * cannot be forgotten. Rendered once by DirectoryTemplate (link to the guide)
 * and by the guide page (link back to the section) via
 * components/templates/SectionGuideLinks.tsx.
 *
 * Checked against out/ by scripts/qa/check-section-guide-links.mjs, which
 * reads this file, so keep it a plain object literal of string arrays.
 */
export const SECTION_GUIDES: Record<string, ReadonlyArray<string>> = {
	accountants: ["cyprus-tax-return-filing"],
	"adventure-activities": [],
	"after-school-activities": ["kids-camps-after-school-activities-cyprus"],
	"art-culture": [],
	"bike-shops": ["cycling-guide"],
	"childcare-nurseries": ["nurseries-pre-school-cyprus"],
	"co-living": [],
	"community-gardens": [],
	"corporate-services": [
		"cyprus-company-formation",
		"company-types-comparison",
	],
	coworking: [],
	"cyprus-influencers": [],
	"ev-charging": [],
	"expat-communities": ["expats-in-larnaca", "cyprus-whatsapp-telegram-groups"],
	"farmers-markets": ["home-cooking-ingredients"],
	"fitness-wellness": [],
	food: ["cypriot-cuisine-guide", "restaurant-reservations"],
	"halal-kosher": ["halal-kosher-food-cyprus"],
	"home-services": ["finding-tradespeople-cyprus"],
	"immigration-lawyers": ["residency-and-visas"],
	"international-grocery": ["home-cooking-ingredients"],
	"laser-tag": [],
	"long-term-rentals": ["rental-transition-guide", "buying-vs-renting-cyprus"],
	"mental-health-services": ["english-speaking-therapists-cyprus"],
	photographers: [],
	"property-lawyers": ["property-lawyers-cyprus"],
	"property-management": ["property-management-cyprus"],
	"religious-services": [],
	"rooftop-bars": [],
	shopping: [],
	"specialist-doctors": ["healthcare-in-cyprus", "gesy-registration-guide"],
	"sports-clubs": [
		"cyprus-whatsapp-telegram-groups",
		"cycling-guide",
		"hiking-trails-guide",
	],
	"startup-ecosystem": ["startup-visa-ict"],
	"summer-camps": ["kids-camps-after-school-activities-cyprus"],
	"tax-law": [],
	"veterinary-services": ["moving-to-cyprus-with-pets"],
	volunteering: [],
	wineries: [],
};

export const guidesForSection = (slug: string): ReadonlyArray<string> =>
	SECTION_GUIDES[slug] ?? [];

export const sectionsForGuide = (guideSlug: string): string[] =>
	Object.entries(SECTION_GUIDES)
		.filter(([, g]) => g.includes(guideSlug))
		.map(([s]) => s);

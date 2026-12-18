/**
 * Property management companies in Cyprus.
 * Covers property managers across Limassol, Paphos, and Larnaca.
 *
 * REA-156: register status of each name is NOT yet verified (see factcheck
 * REA-150 report), so licensedByRERA stays false until each name is checked
 * at https://ktimatomesites.com/agents/.
 */

import type { City } from "@/lib/food";

export type { City } from "@/lib/food";
export { ALL_CITIES } from "@/lib/food";

export type PropertyManager = {
	name: string;
	cities: City[];
	why?: string;
	licensedByRERA?: boolean;
	website?: string;
	address?: string;
	phone?: string;
	email?: string;
};

export type PropertyManagementTip = {
	heading: string;
	body: string;
};

// ---------------------------------------------------------------------------
// Property management tips
// ---------------------------------------------------------------------------

export const PROPERTY_MANAGEMENT_TIPS: ReadonlyArray<PropertyManagementTip> = [
	{
		heading: "Check the company's registration before signing anything",
		body: "Under the Real Estate Agents Law 71(I)/2010, anyone acting as an intermediary in selling, buying or letting property (leases over one month) must be registered with the Council of Real Estate Agents. Pure management work is not clearly covered by that law, so ask the company what it is licensed for. The Council's register is at ktimatomesites.com/agents: cross-check the company's name AND the individual agent's name before engaging. Unregistered operators are outside the Council's disciplinary process.",
	},
	{
		heading: "Understand what 'property management' covers, it varies widely",
		body: "Cyprus property management contracts range from basic rent collection only to full-service management including maintenance coordination, tenant finding, utility management, annual property inspections, and tax filing assistance. Fees are not regulated and quotes vary, so get 2-3 written quotes. Get a written scope of services before signing, and check in writing what is excluded, such as major repairs above a stated limit, legal disputes, and owner insurance.",
	},
	{
		heading: "Non-resident owners: rental income must be declared in Cyprus",
		body: "If you are a non-resident owner renting your Cyprus property, rental income arising in Cyprus must be declared locally. Confirm the current rules with the Cyprus Tax Department (tax.gov.cy) or a Cyprus accountant. A good property manager will either handle this or work alongside your accountant. Ask specifically: 'Do you provide monthly rental statements and an annual summary for my tax filing?' Managers who cannot produce clear documentation create audit risk for you.",
	},
	{
		heading:
			"Inspect the property in person or via a trusted local agent before any management agreement",
		body: "Property management companies are incentivised to sign management agreements quickly. Before signing, inspect the property's current condition, check the title deed status and who owns the property before letting, and ask for a statement of any unpaid common-expense charges.",
	},
];

// ---------------------------------------------------------------------------
// Property management companies
// REA-156: removed entries with unverified existence or no official website
// (Paphos Property Management Ltd, Larnaca Property Services, Century 21,
// Prime Property) per REA-150 B11/B12. Re-add only with a verified source.
// Remax re-added 2026-10-21 by owner decision.
// DOM Real Estate removed 2026-12-14: its own pages describe sales and
// rentals only, no management service.
// ---------------------------------------------------------------------------

export const PROPERTY_MANAGERS: ReadonlyArray<PropertyManager> = [
	// ── Limassol ─────────────────────────────────────────────────────────────
	{
		name: "Aristo Developers Property Management",
		cities: ["Limassol", "Paphos"],
		why: "The property management arm of Aristo Developers, a Cyprus developer, handles apartments and villas in Limassol and Paphos. Check its scope of services with the company.",
		licensedByRERA: false,
		website: "https://www.aristodevelopers.com",
	},
	{
		name: "Ledra Estates",
		cities: ["Nicosia"],
		why: "Nicosia agency that specialises in historic, listed properties and traditional Cypriot architecture, mostly in the walled city. Its own site says it is part of Karis Estates Property Consultants (agent registration No. 982) and handles sale, rental, management and refurbishment of those properties. It lists no management scope or fees, so ask for both.",
		licensedByRERA: false,
		website: "https://ledraestates.com",
		address: "6-8 Acheon Road, Achaia Court, Office No.8e, Nicosia",
		phone: "+357 22 776 538",
		email: "info@ledraestates.com",
	},
	// Re-added 2026-10-21 by owner decision (removed in #167, REA-156). Website checked live 2026-10-21.
	{
		name: "Remax Cyprus, Property Management Division",
		cities: ["Limassol", "Larnaca", "Nicosia"],
		why: "RE/MAX Cyprus has a property management page. It lists finding and assessing tenants, rental contracts, collecting and paying over rent, repairs and maintenance, and paying the owner's expenses and taxes, plus optional monthly checks for owners abroad. Its site lists offices in Limassol, Larnaca and Nicosia under different office names (such as RE/MAX Capital and RE/MAX Alliance), so confirm which office would manage your property.",
		licensedByRERA: false,
		website: "https://www.remax.com.cy",
	},

	// ── Paphos ───────────────────────────────────────────────────────────────
	{
		name: "Pafilia Property Management",
		cities: ["Paphos"],
		why: "The management arm of Pafilia, a Paphos developer. Handles complexes throughout the Paphos region. Most relevant to owners of units within Pafilia-built developments.",
		licensedByRERA: false,
		website: "https://www.pafilia.com",
	},

	// ── Island-wide / multi-city ──────────────────────────────────────────────
	{
		name: "Danos, Property & Facilities Management",
		cities: ["Limassol", "Larnaca", "Paphos"],
		why: "Real estate consultancy with a property and facilities management division, listed for Limassol, Larnaca and Paphos. Check the company's own site for its accreditations and services.",
		licensedByRERA: false,
		website: "https://www.danos.com.cy",
	},

	// ── Business-confirmed listings ───────────────────────────────────────────
	{
		name: "BluCove Stays",
		cities: ["Paphos"],
		address: "Paphos, Cyprus",
		phone: "+357 97 744 090",
		website: "https://blucovestays.com",
		email: "contact@blucovestays.com",
		why: "Paphos district holiday-let manager. Its own pages list cleaning, guest communication, listing management, maintenance and help with the tourism registration. The full-service fee is 15% to 25% of booking revenue with no setup fee; structural repairs, insurance and utility bills are not included.",
	},
	{
		name: "NiSea Realty",
		cities: ["Limassol"],
		address:
			"Omirou 38, Pavoka Center Block A-B, No 5, Ag. Nicolaos, 3095, Limassol",
		phone: "+357 99 033 733",
		website: "https://nisea.cy",
		why: "Licensed Limassol agency (R.N. 1378, L.N. 690/E). The pages we read describe sales, not management, so ask whether it manages properties for owners and what it charges.",
	},
	{
		name: "Maximus Cyprus",
		cities: ["Paphos"],
		address: "9 Alonion, Peyia, 8560, Cyprus",
		phone: "+357 96 331 064",
		website: "https://maximuscyprus.com/en",
		why: "Paphos and Peyia manager for both kinds of let. Short-term: Airbnb and Booking.com setup, pricing, cleaning and guest support, with a monthly income and expense report in English. Long-term: tenant finding and checks, contracts, rent collection, repairs, deposits and end-of-tenancy settlement. The fee is set in a written proposal.",
	},
	{
		name: "STAY Short Lets",
		cities: ["Nicosia", "Limassol", "Larnaca", "Paphos", "Ayia Napa"],
		address:
			"Offices: 31 Archbishop Kyprianou, Strovolos 2059 (Nicosia); 18 Dionysiou Solomou, Ayia Napa 5330. Its site also lists Famagusta, Paphos, Larnaca and Limassol as regions it serves.",
		phone: "+357 7000 25 75",
		website: "https://stayshortlets.com",
		why: "Short-let (Airbnb-style) manager rather than a long-term rental manager. Its own site lists listing creation, dynamic pricing, guest management and maintenance, and offers a guaranteed income programme. Ask for the contract terms and fee in writing.",
	},
	{
		name: "DDN Real Deal Estates Ltd",
		cities: ["Limassol"],
		address: "246 Archiepiskopou Makariou III, 3105 Limassol, Cyprus",
		phone: "+357 25 25 55 05",
		email: "aleczander.s@realdeal.cy",
		website: "https://realdeal.cy/property-management",
	},
];

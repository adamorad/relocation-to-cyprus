/**
 * Sports & Recreation Clubs section content.
 *
 * Research sources: club websites, Cyprus Sports Organisation listings,
 * Cyprus Tennis Federation, Cyprus Sailing Federation, local expat forums.
 * Fees and schedules change, verify directly with clubs before acting.
 */

import type { City } from "@/lib/food";

export type { City } from "@/lib/food";
export { ALL_CITIES } from "@/lib/food";

export type SportsClub = {
	name: string;
	/** URL anchor id when it differs from listingId(name), e.g. after a rename. */
	anchor?: string;
	city?: City;
	sport?: string;
	level?: "beginner" | "recreational" | "competitive" | "all";
	englishWelcome?: boolean;
	annualFeeApprox?: number;
	why?: string;
	website?: string;
	address?: string;
	phone?: string;
	email?: string;
};

export type SportsTip = {
	heading: string;
	body: string;
};

// ---------------------------------------------------------------------------
// All sports represented in the data (for filter chips)
// ---------------------------------------------------------------------------

export const ALL_SPORTS: ReadonlyArray<string> = [
	"Tennis",
	"Padel",
	"Golf",
	"Sailing",
	"Running",
	"Football",
	"Rugby",
	"Swimming",
	"Cycling",
	"Triathlon",
	"Martial Arts",
	"Cricket",
	"Basketball",
	"Equestrian",
	"Yoga & Fitness",
];

// ---------------------------------------------------------------------------
// Relocator tips
// ---------------------------------------------------------------------------

export const SPORTS_TIPS: ReadonlyArray<SportsTip> = [
	{
		heading: "How do I join a sporting club in Cyprus?",
		body: "Pick a club in the list on this page and contact it by phone, email or its website to ask about a trial session, membership and fees. Clubs marked English welcome run sessions in English. Fees shown are approximate yearly amounts and change, so confirm them with the club.",
	},
	{
		heading: "Which sporting clubs in Cyprus welcome English speakers?",
		body: "Many clubs on this page are marked English welcome, including tennis, padel, golf, sailing and cricket clubs. Use the sport and city filters, then ask the club about the language of coaching and communication before you join.",
	},
	{
		heading: "How much does a sporting club in Cyprus cost?",
		body: "The yearly fees we list run from about EUR 200 to EUR 2,500, depending on the sport and the club. The golf clubs we list sit at the top and the Limassol Cricket Club near the bottom. Fees change, so confirm with the club.",
	},
	{
		heading: "Where are the professional football clubs?",
		body: "Professional football clubs and the league are run under the Cyprus Football Association (cfa.com.cy). This page lists clubs adults can join to play, not teams to follow.",
	},
	{
		heading: "Sailing from Limassol and St. Raphael Marina",
		body: "Limassol Marina and St. Raphael Marina are the main sailing hubs on the island. Both have active yacht clubs running weekly races and cruising rallies. The sailing season runs year-round thanks to the climate, with racing leagues most active October to May.",
	},
	{
		heading: "Hash House Harriers run monthly",
		body: "The Cyprus Hash House Harriers (Cyprus H3) organise monthly hashing runs across the island, a social running and orienteering tradition popular with expats globally. A great way to explore the countryside and meet people quickly.",
	},
];

// ---------------------------------------------------------------------------
// Clubs
// ---------------------------------------------------------------------------

export const SPORTS_CLUBS: ReadonlyArray<SportsClub> = [
	// ── Tennis ────────────────────────────────────────────────────────────────
	{
		name: "Limassol Sporting Club (Tennis)",
		city: "Limassol",
		sport: "Tennis",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 600,
		why: "The largest and most established tennis facility in Limassol. Multiple clay and hard courts, resident pros, junior academy, and active adult leagues. Very expat-friendly with English-speaking coaches.",
		website: "https://www.limassolsportingclub.com",
	},
	{
		name: "Aphrodite Hills Tennis Academy",
		city: "Paphos",
		sport: "Tennis",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 700,
		why: "Part of the Aphrodite Hills Resort complex. Professional-grade facilities with resident coaches, a high-performance programme for juniors, and social tennis for adults. Beautiful setting above Kouklia.",
		website: "https://www.aphroditehills.com/",
	},
	{
		name: "Larnaca Tennis Club",
		city: "Larnaca",
		sport: "Tennis",
		level: "recreational",
		englishWelcome: true,
		annualFeeApprox: 480,
		why: "Central Larnaca club with clay courts, coaching, and a welcoming social atmosphere. Smaller than the Limassol clubs but easier to integrate into. Strong expat membership.",
	},
	{
		name: "Paphos Tennis Club",
		city: "Paphos",
		sport: "Tennis",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 450,
		why: "Club-level tennis in Kato Paphos. Friendly mix of local and expat players, regular league play, and coaching for beginners. Good entry point for new arrivals in Paphos.",
	},
	// ── Padel ─────────────────────────────────────────────────────────────────
	{
		name: "Padel Cyprus (Limassol)",
		city: "Limassol",
		sport: "Padel",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 400,
		why: "One of the largest padel facilities in Cyprus with multiple covered courts in Limassol. Regular tournaments, coaching clinics, and a well-organised app-based booking system. Fast-growing membership.",
		website: "https://www.padelcyprus.com",
	},
	{
		name: "Pafiakos Padel Club",
		city: "Paphos",
		sport: "Padel",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 380,
		why: "Leading padel facility in the Paphos area. Modern courts, regular social sessions, and organised beginner programmes. The Paphos expat community has made this a natural social hub.",
	},
	// ── Golf ──────────────────────────────────────────────────────────────────
	{
		name: "Secret Valley Golf Club",
		city: "Paphos",
		sport: "Golf",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 1800,
		why: "18-hole championship course designed by Tony Jacklin in a dramatic volcanic valley setting. One of Cyprus's top courses. Membership includes access to the driving range and regular competitions.",
		website: "https://csvgolf.com",
	},
	{
		name: "Aphrodite Hills Golf Club",
		city: "Paphos",
		sport: "Golf",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 2500,
		why: "Clifftop 18-hole course with sea views, designed by Cabell B. Robinson. One of the best courses in the Eastern Mediterranean. The resort setting means full practice facilities and a pro shop.",
		website: "https://www.aphroditehills.com/golf",
	},
	// 2026-10-21: why text copied from the club's own description (email from golfmarketing@eleagolfclub.com, 14 Oct 2026).
	// 2026-10-28: "five-star hotels and resorts" removed at the club's request (REA-277, email 26 Oct 2026: the club has no hotel yet).
	{
		name: "Elea Golf Club",
		city: "Paphos",
		sport: "Golf",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 2200,
		why: "Located in the heart of Pafos, Cyprus, close to archaeological sites, places of interest, and the Pafos International Airport, lies the prestigious, award-winning Eléa Golf Club, designed by golfing great Sir Nick Faldo.",
		website: "https://www.eleagolfclub.com",
	},
	{
		name: "Minthis Hills Golf Club",
		city: "Paphos",
		sport: "Golf",
		level: "recreational",
		englishWelcome: true,
		annualFeeApprox: 1600,
		why: "9-hole course in the Troodos foothills above Paphos. Lower membership cost than the resort courses, relaxed atmosphere, and a social club with regular competitions for expat golfers.",
		website: "https://www.minthis.com",
	},
	// ── Sailing ───────────────────────────────────────────────────────────────
	{
		name: "Limassol Nautical Club",
		city: "Limassol",
		sport: "Sailing",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 800,
		why: "The primary sailing and motorboat club in Limassol, based at the old port. Active racing calendar, dinghies and keelboats, and a strong social programme. English is widely spoken.",
		website: "https://www.limassolnauticalclub.com",
	},
	{
		name: "St. Raphael Marina Sailing",
		city: "Limassol",
		sport: "Sailing",
		level: "recreational",
		englishWelcome: true,
		annualFeeApprox: 600,
		why: "Sailing and cruising activities based out of St. Raphael Marina in east Limassol. Strong cruising fleet, regular social sails, and RYA-certified courses for newcomers to sailing.",
		website: "https://www.straphael.com",
	},
	{
		name: "Paphos Aphrodite Sailing Club",
		city: "Paphos",
		sport: "Sailing",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 650,
		why: "Active sailing club based at Paphos harbour. Friendly membership, weekly racing, and cruising rallies to nearby Greek islands in summer. Ideal for sailors relocating to the Paphos area.",
	},
	// ── Running ───────────────────────────────────────────────────────────────
	{
		name: "Limassol Running Club",
		city: "Limassol",
		sport: "Running",
		level: "all",
		englishWelcome: true,
		why: "The main English-speaking running community in Limassol. Regular group runs along the seafront and in the Troodos foothills, WhatsApp coordination, and organised participation in Cyprus races. Free to join.",
	},
	{
		name: "Cyprus Hash House Harriers",
		city: "Limassol",
		sport: "Running",
		level: "recreational",
		englishWelcome: true,
		why: "Monthly social hashing runs (running and orienteering combined with beer and socialising) across the island. One of the oldest expat social clubs in Cyprus. Runs in different locations each month, check the Facebook group.",
	},
	// ── Rugby ─────────────────────────────────────────────────────────────────
	// ── Football ──────────────────────────────────────────────────────────────
	{
		name: "Limassol Expat Football League",
		city: "Limassol",
		sport: "Football",
		level: "recreational",
		englishWelcome: true,
		why: "Informal 5-a-side and 7-a-side league organised by the expat community. Multiple age and ability groups. Matches on weekday evenings and Saturday mornings at public pitches across Limassol.",
	},
	// ── Triathlon & Cycling ───────────────────────────────────────────────────
	{
		name: "Limassol Triathlon Club",
		city: "Limassol",
		sport: "Triathlon",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 250,
		why: "Active triathlon club covering swim, bike and run training across the Limassol area. Strong participation in the annual Limassol Triathlon. Open water swim sessions at Dasoudi Beach in summer.",
	},
	// ── Cricket ───────────────────────────────────────────────────────────────
	{
		name: "Limassol Cricket Club",
		city: "Limassol",
		sport: "Cricket",
		level: "recreational",
		englishWelcome: true,
		annualFeeApprox: 200,
		why: "The main cricket club in Cyprus, with a British expat membership. Sunday matches in season, a small but active social programme, and a grass pitch. Cyprus's oldest expat sports club.",
	},
	// ── Swimming ──────────────────────────────────────────────────────────────
	{
		name: "Larnaca Swimming Club",
		city: "Larnaca",
		sport: "Swimming",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 400,
		why: "Municipal pool-based swimming club with lanes for adult lap swimming, coached squads for competitive swimmers, and a learn-to-swim programme for children. One of the most active clubs in the Larnaca area.",
	},
	// ── Equestrian ────────────────────────────────────────────────────────────
	{
		name: "Limassol Horse Riding Club",
		city: "Limassol",
		sport: "Equestrian",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 1200,
		why: "BHS-affiliated riding club in the hills above Limassol. Lessons for beginners through to advanced dressage and showjumping. English-speaking instructors. Hacking trails in the surrounding countryside.",
	},
	// ── Yoga & Fitness ────────────────────────────────────────────────────────
	{
		name: "Paphos Yoga & Wellness Studio",
		city: "Paphos",
		sport: "Yoga & Fitness",
		level: "all",
		englishWelcome: true,
		annualFeeApprox: 600,
		why: "Well-regarded yoga studio in Kato Paphos with classes in English. Hatha, Vinyasa, and Yin yoga, plus Pilates and meditation workshops. Popular with the British expat community in Paphos.",
	},
	// ── Business-confirmed listings ───────────────────────────────────────────
	{
		name: "NICOSIA PADEL CLUB",
		city: "Nicosia",
		address:
			"200 Kyrenias Street, Aglatzia (behind Kapnos Shuttle Service), Nicosia 2112, CY",
		phone: "+357 97 960525",
		website: "https://www.nicosiapadelclub.com/",
	},
	{
		name: "Dive Cypria",
		website: "https://divecypria.cy",
		address:
			"390 Leoforo Protaras, Cavo Gkreko, 5296, Paralimni, Famagusta, Cyprus",
		phone: "+357 97 754194",
	},
	{
		name: "Nicosia Rugby",
		city: "Nicosia",
		sport: "Rugby",
		why: "The only Nicosia club on the Cyprus Rugby Federation's club page. Federation contact: secretary@cyprus-rugby.com.",
		website: "https://www.facebook.com/nicosiarugby",
	},
	{
		name: "Pittakouris Riding Club",
		address: "Spyrou Kyprianou 100 (entrance from Lexeko), Lythrodontas 2565",
		phone: "+357 94 268826",
		website: "http://pittakourisridingclub.com/",
	},
	{
		name: "Cyprus International Sailing Club",
		phone: "+357 96 655136",
		website: "https://cisc.cy/",
	},
	{
		name: "Pissouri Bay Divers",
		phone: "+357 96 530761",
		website: "https://www.pissouribaydivers.com",
		email: "info@pissouribaydivers.com",
	},
	{
		name: "Paphos Rugby Union Football Club",
		anchor: "paphos-tigers",
		city: "Paphos",
		sport: "Rugby",
		address: "Trains at Sportivo Emba, Paphos",
		website: "https://www.paphostigers.com",
		email: "rugby@paphostigers.com",
	},
	{
		name: "Larnaca Chess Club",
		city: "Larnaca",
		address: "Caffe Nero, Mackenzie, Larnaca",
		why: "Meets at Caffe Nero, Mackenzie, Larnaca, on Fridays 18:00-22:00. Also on Facebook (Larnaca Chess Club) and Instagram (@larnacachessclub).",
		phone: "+357 95957371 / +357 99484088",
		website: "https://larnacachess.com",
		email: "info@larnacachess.com",
	},
];

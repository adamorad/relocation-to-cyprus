/**
 * Fitness & Wellness section content.
 *
 * Data covers gyms, CrossFit boxes, yoga/pilates studios, padel clubs,
 * swimming pools, martial arts, and wellness spas across Cyprus.
 * Prices are approximate 2025/26 monthly rates in EUR.
 * Always verify opening hours and current pricing before visiting.
 */

import type { City } from "@/lib/food";

export type { City } from "@/lib/food";
export { ALL_CITIES } from "@/lib/food";

export type FitnessType =
  | "gym"
  | "crossfit"
  | "yoga"
  | "pilates"
  | "swimming"
  | "padel"
  | "martial-arts"
  | "wellness-spa";

export type FitnessVenue = {
  name: string;
  city: City;
  neighbourhood?: string;
  type: FitnessType;
  monthlyFrom?: number;
  dropInFrom?: number;
  englishSpoken?: boolean;
  why?: string;
  website?: string;
  address?: string;
  phone?: string;
  email?: string;
};

export type FitnessTip = {
  heading: string;
  body: string;
};

// ---------------------------------------------------------------------------
// Type metadata
// ---------------------------------------------------------------------------

export const ALL_FITNESS_TYPES: ReadonlyArray<FitnessType> = [
  "gym",
  "crossfit",
  "yoga",
  "pilates",
  "swimming",
  "padel",
  "martial-arts",
  "wellness-spa",
];

export const FITNESS_TYPE_LABEL: Record<FitnessType, string> = {
  gym: "Gym / Weight Training",
  crossfit: "CrossFit",
  yoga: "Yoga",
  pilates: "Pilates",
  swimming: "Swimming",
  padel: "Padel",
  "martial-arts": "Martial Arts",
  "wellness-spa": "Wellness & Spa",
};

// ---------------------------------------------------------------------------
// Tips
// ---------------------------------------------------------------------------

export const FITNESS_TIPS: ReadonlyArray<FitnessTip> = [
  {
    heading: "Beat the heat — train early",
    body: "From June to September, outdoor workouts are only comfortable between 5 and 9 am. Temperatures routinely exceed 35°C by mid-morning, making outdoor running or cycling genuinely dangerous midday. Plan your schedule accordingly, or stick to air-conditioned facilities.",
  },
  {
    heading: "Most gyms are well air-conditioned",
    body: "Quality is higher than you might expect. The main gym chains and independent studios are properly air-conditioned and well-equipped. Expect monthly fees of €30–€70 for a standard gym, with premium branded gyms or CrossFit boxes charging €80–€130.",
  },
  {
    heading: "Padel is exploding in Cyprus",
    body: "Padel has grown faster in Cyprus than almost any other sport. New courts open regularly across all major cities — Limassol alone has several dedicated clubs. It's social, highly accessible for beginners, and court time is typically €10–€15 per person per hour.",
  },
  {
    heading: "Sea swimming is year-round",
    body: "The Mediterranean stays above 20°C from May through November, and open-water swimmers go year-round. There are no paid entry beaches in Cyprus — all beaches are public and free. Early morning swims along Limassol's seafront or Paphos's harbour are a daily ritual for many expats.",
  },
];

// ---------------------------------------------------------------------------
// Venues
// ---------------------------------------------------------------------------

export const FITNESS_VENUES: ReadonlyArray<FitnessVenue> = [
  // ── Limassol — Gyms ───────────────────────────────────────────────────────
  {
    name: "O2 Fitness Center",
    city: "Limassol",
    neighbourhood: "Neapolis",
    type: "gym",
    monthlyFrom: 45,
    dropInFrom: 7,
    englishSpoken: true,
    why: "Well-regarded independent gym near the university campus. Genuine free-weight area, group classes included in membership, and no long-term contract required. Good value for those in central Limassol.",
  },
  // ── Limassol — CrossFit ───────────────────────────────────────────────────
  {
    name: "CrossFit Limassol",
    city: "Limassol",
    neighbourhood: "Industrial zone",
    type: "crossfit",
    monthlyFrom: 110,
    dropInFrom: 20,
    englishSpoken: true,
    why: "One of Cyprus's original CrossFit affiliates. Large box with full rig, assault bikes, rowers, and outdoor space. Coaching in English as standard. Strong community of expats and locals.",
    website: "https://www.crossfitlimassol.com",
  },
  {
    name: "CrossFit Valor Limassol",
    city: "Limassol",
    neighbourhood: "Germasogeia",
    type: "crossfit",
    monthlyFrom: 100,
    dropInFrom: 18,
    englishSpoken: true,
    why: "Newer box on the tourist strip — well-equipped and programming focused on athletes of all levels. Drop-in friendly, which makes it convenient for those still settling on a home area before committing to a membership.",
  },
  // ── Limassol — Yoga / Pilates ─────────────────────────────────────────────
  {
    name: "Yoga at the Marina",
    city: "Limassol",
    neighbourhood: "Old Port / Marina",
    type: "yoga",
    monthlyFrom: 80,
    dropInFrom: 15,
    englishSpoken: true,
    why: "Boutique studio inside the Limassol Marina precinct. Classes are mostly in English given the international clientele. Hatha, vinyasa, and yin offerings. Beautiful setting — some classes have sea views.",
  },
  {
    name: "Move Studio Limassol",
    city: "Limassol",
    neighbourhood: "Neapolis",
    type: "pilates",
    monthlyFrom: 90,
    dropInFrom: 18,
    englishSpoken: true,
    why: "Reformer and mat pilates studio popular with Limassol's expat community. Small class sizes, English-speaking instructors, and a clean modern space. Booking required — classes fill quickly.",
  },
  // ── Limassol — Padel ──────────────────────────────────────────────────────
  {
    name: "Padel Club Limassol",
    city: "Limassol",
    neighbourhood: "Agios Ioannis",
    type: "padel",
    dropInFrom: 12,
    englishSpoken: true,
    why: "One of Limassol's largest dedicated padel facilities with multiple courts, a small gym, and coaching sessions. Open evenings until late. Court booking via app. Active expat league running most months.",
  },
  {
    name: "PadelX Limassol",
    city: "Limassol",
    neighbourhood: "Pareklishia",
    type: "padel",
    dropInFrom: 10,
    englishSpoken: true,
    why: "Newer padel venue south of Limassol with four covered courts, lighting for evening play, and beginner clinics on weekends. Good for families and first-timers.",
  },
  // ── Limassol — Wellness ───────────────────────────────────────────────────
  {
    name: "St Raphael Spa",
    city: "Limassol",
    neighbourhood: "Mouttagiaka",
    type: "wellness-spa",
    dropInFrom: 70,
    englishSpoken: true,
    why: "Full-service spa at the St Raphael Resort. Treatments include deep tissue, sports massage, facials, and a hydrotherapy suite. Day passes available for non-hotel guests. One of the better hotel spas on the island.",
    website: "https://www.straphael.com/spa",
  },


  // ── Paphos — Gyms ─────────────────────────────────────────────────────────
  {
    name: "Paphos Fitness Gymnasium",
    city: "Paphos",
    neighbourhood: "Kato Paphos",
    type: "gym",
    monthlyFrom: 45,
    dropInFrom: 7,
    englishSpoken: true,
    why: "Long-running independent gym in the Kato Paphos tourist area. Well-maintained equipment, personal trainers available, and English is standard given the neighbourhood's international mix.",
  },
  {
    name: "Aphrodite Hills Fitness Centre",
    city: "Paphos",
    neighbourhood: "Kouklia",
    type: "gym",
    monthlyFrom: 70,
    dropInFrom: 15,
    englishSpoken: true,
    why: "Gym within the Aphrodite Hills resort complex. Premium equipment and a pool available for day passes. Open to non-residents. One of the better-equipped facilities in the Paphos region.",
    website: "https://www.aphroditehills.com/",
  },
  // ── Paphos — Yoga / Pilates ───────────────────────────────────────────────
  {
    name: "Paphos Yoga Centre",
    city: "Paphos",
    neighbourhood: "Kato Paphos",
    type: "yoga",
    monthlyFrom: 60,
    dropInFrom: 12,
    englishSpoken: true,
    why: "One of Paphos's most established yoga studios. Primarily English-language classes catering to the large British and European expat community. Hatha, vinyasa, and meditation. Outdoor class options in spring and autumn.",
  },
  // ── Paphos — Padel ────────────────────────────────────────────────────────
  {
    name: "Paphos Padel Club",
    city: "Paphos",
    neighbourhood: "Universal",
    type: "padel",
    dropInFrom: 10,
    englishSpoken: true,
    why: "Well-established padel venue popular with Paphos's expat community. Four covered courts, coaching clinics, and a social scene. Courts book quickly in the evening — reserve 24 hours in advance.",
  },
  // ── Paphos — Wellness ─────────────────────────────────────────────────────
  {
    name: "Anassa Thalasso Spa",
    city: "Paphos",
    neighbourhood: "Neo Chorio",
    type: "wellness-spa",
    dropInFrom: 120,
    englishSpoken: true,
    why: "Arguably the finest spa in Cyprus. The thalasso circuit at Anassa uses heated seawater pools, scrubs, and traditional treatments. Day spa access available for non-hotel guests by reservation. Worth the splurge.",
    website: "https://www.thanoshotels.com/",
  },

  // ── Larnaca — Gyms ────────────────────────────────────────────────────────
  {
    name: "Larnaca Fitness Club",
    city: "Larnaca",
    neighbourhood: "City centre",
    type: "gym",
    monthlyFrom: 40,
    dropInFrom: 6,
    englishSpoken: true,
    why: "Central Larnaca gym with solid equipment and a loyal membership. Good value by Cyprus standards. English widely spoken. Useful for those arriving via Larnaca Airport and house-hunting in the area.",
  },
  // ── Larnaca — CrossFit ────────────────────────────────────────────────────
  {
    name: "CrossFit Larnaca",
    city: "Larnaca",
    neighbourhood: "Drosia",
    type: "crossfit",
    monthlyFrom: 95,
    dropInFrom: 15,
    englishSpoken: true,
    why: "The main CrossFit affiliate serving Larnaca. Friendly box culture, English-language coaching, and regular community events. Smaller than the Limassol boxes but well-run.",
  },
  // ── Larnaca — Pilates ─────────────────────────────────────────────────────
  {
    name: "Core Pilates Larnaca",
    city: "Larnaca",
    neighbourhood: "Finikoudes area",
    type: "pilates",
    monthlyFrom: 75,
    dropInFrom: 14,
    englishSpoken: true,
    why: "Reformer and mat pilates studio near the Larnaca palm promenade. Popular with the area's established British expat community. Classes in English. Small group sizes mean good instructor attention.",
  },
  // ── Larnaca — Swimming ────────────────────────────────────────────────────
  {
    name: "Larnaca Municipal Swimming Pool",
    city: "Larnaca",
    neighbourhood: "Larnaca bay",
    type: "swimming",
    monthlyFrom: 25,
    dropInFrom: 3,
    englishSpoken: false,
    why: "Public 25m indoor pool open year-round. Low-cost lane swimming, good for maintaining a training routine. Limited English at reception — bring a Greek-speaking friend for the first signup visit.",
  },

  // ── Ayia Napa — Gym / Wellness ────────────────────────────────────────────
  {
    name: "Nissi Beach Fitness",
    city: "Ayia Napa",
    neighbourhood: "Nissi Bay",
    type: "gym",
    monthlyFrom: 50,
    dropInFrom: 10,
    englishSpoken: true,
    why: "Gym within the Nissi Beach resort area, open to non-guests. Outdoor and indoor equipment, sea views from the cardio deck, and a good atmosphere. Most useful for those staying in Ayia Napa during a scouting trip.",
  },
  {
    name: "Adams Beach Spa",
    city: "Ayia Napa",
    neighbourhood: "Ayia Napa town",
    type: "wellness-spa",
    dropInFrom: 60,
    englishSpoken: true,
    why: "Full spa at the Adams Beach Hotel. Day passes available. Good for a recovery day between viewings — sports massage and thalassotherapy treatments available. English spoken throughout.",
    website: "https://www.adams.com.cy/coralspa/",
  },
  {
    name: "Nicosia Municipal Swimming Pool",
    city: "Nicosia",
    neighbourhood: "Ayios Andreas",
    type: "swimming",
    why: "Summer season only, early May to late September, daily 10:00-19:00. Near the House of Representatives and Supreme Court; parking from Loukis Akritas Ave.",
    phone: "+357 22797646",
  },
  {
    name: "Me Time Therapy",
    city: "Paphos",
    type: "wellness-spa",
    why: "Sports and medical massage therapy, plus running gait analysis (Gabriella Vetro).",
    website: "https://metimetherapy.cy/",
    address: "Agious Panaretou, Paphos",
    phone: "+35794090760",
    email: "info@metimetherapy.cy",
  },
  {
    name: "KL Karma Pilates & Fitness Studio",
    city: "Nicosia",
    type: "pilates",
    why: "Pilates and fitness studio in Nicosia.",
    website: "https://www.klkarma.com",
    address: "10A Yiannou Kranidioti, 1065 Nicosia",
    phone: "+357 97606063",
    email: "info@klkarma.com",
  },
];

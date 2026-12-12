import {
	eur,
	SI_MAX_INSURABLE_ANNUAL,
	SI_MAX_INSURABLE_MONTHLY,
} from "./facts/tax";
import {
	FEES_GRAMMAR_LIMASSOL,
	FEES_GRAMMAR_LIMASSOL_CYPRIOT,
	FEES_HERITAGE,
	feeRange,
	SRC as HT_SRC,
} from "./facts/health-transport";
import type { GuideInfo } from "./guides";

/**
 * SEO content batch 5 (July 2026) — research-backed guides.
 * Employment, marriage and school-fees guides for relocating families.
 */
export const GUIDES_BATCH5: GuideInfo[] = [
	{
		slug: "working-in-cyprus-employee-rights",
		datePublished: "2026-07-14",
		dateModified: "2026-10-02",
		lastChecked: "2026-10-02",
		sources: [
			{
				label: "Social Insurance Services: Basic insurable earnings 1981-2026",
				url: "https://www.mlsi.gov.cy/mlsi/sid/sidv2.nsf/All/9AD159715525E49CC22584D90030E8FF?OpenDocument",
			},
		],
		category: "business",
		title: "Employee Rights in Cyprus (2026 Guide)",
		description:
			"Minimum wage, annual leave, notice periods, social insurance and the 13th salary — a plain-English guide to Cyprus employment law for expats.",
		sections: [
			{
				heading: "Your Employment Contract and Minimum Terms",
				body: "Under the Transparent and Predictable Working Conditions Law of 2023, every employer in Cyprus must provide a written statement of employment terms within seven days of your start date. For EU nationals this is a straightforward administrative step; if you are arriving from outside the EU, it sits alongside your immigration documentation — see the yellow-slip-meu1-guide for details on the registration certificate you will need.\n\nYour written contract must specify at minimum: the names of both parties, your start date, place of work, job title or description, pay and pay frequency, working hours, and applicable notice periods. It should also identify any relevant collective agreement, because certain sectors — banking, retail, the semi-government sector — operate under collective agreements that grant benefits beyond the statutory floor.\n\nCyprus law draws a clear line between what parties can and cannot negotiate away. Any contractual term that gives you fewer rights than the statutory minimum is void; the statutory minimum applies automatically in its place. This covers annual leave, notice periods, and minimum pay — all addressed in the sections below.\n\nIf anything in your contract is unclear or appears to conflict with what you were told verbally, the Department of Labour Relations (part of the Ministry of Labour and Social Insurance) offers free guidance and handles formal complaints. Keep signed copies of every version of your contract and any written variation. Before you sign, ask whether a collective agreement applies in your sector — it may improve significantly on the statutory floor for pay, hours, or leave.",
			},
			{
				heading: "Pay, Minimum Wage and the 13th Salary",
				body: "From 1 January 2026, Cyprus operates a two-tier national minimum wage. Employees in their first six months with an employer are entitled to at least €979 gross per month for full-time work. After completing six months of continuous service with the same employer, the minimum rises to €1,088 gross per month. These rates were set by a Council of Ministers decree in December 2025.\n\nImportant exclusions apply: workers in hotels and catering, domestic employment, agriculture, and maritime work fall outside this regime and are governed instead by sector-specific legislation or collective agreements. If your role falls into one of these categories, verify the applicable minimum with the Department of Labour Relations or your sector union.\n\nThe 13th salary is not mandated by statute for the private sector as a whole — but in practice a large majority of full-time employees in Cyprus receive one. It becomes legally obligatory in three situations: your employment contract explicitly provides for it; your sector collective agreement requires it; or your employer has paid it consistently enough to create an implied contractual right under the Protection of Wages Law. Cyprus labour courts have repeatedly upheld this implied-right principle.\n\nWhen paid, the 13th salary typically amounts to one month of base pay, split in two halves — roughly half before the summer holidays (often June) and half before Christmas (typically mid-to-late December). A small minority of employers, chiefly in banking and the unionised semi-government sector, also pay a 14th salary. Clarify the position in writing before you accept any job offer.",
			},
			{
				heading: "Working Hours, Overtime and Annual Leave",
				body: "The Organisation of Working Time Law implements the EU Working Time Directive in Cyprus and sets a hard ceiling of 48 hours per week — including overtime — averaged over a four-month reference period. This means that while busier weeks are permissible, your average over any four-month window must not exceed 48 hours. Most full-time contracts specify 38 to 40 hours; 40 hours per week is the de facto standard across private-sector employment.\n\nOvertime — work beyond your contracted hours — is generally compensated at a premium on your normal hourly rate, and work on Sundays and public holidays typically attracts a higher rate again; exact terms depend on your contract or the applicable collective agreement. You are also entitled to a minimum of 11 consecutive hours of rest in every 24-hour period and at least one uninterrupted 24-hour rest period each week.\n\nOn annual leave, the Annual Holidays with Pay Law entitles every employee to at least 20 working days of paid leave per year on a five-day-week pattern, or 24 working days on a six-day-week pattern. Leave begins to accrue after a qualifying period of continuous employment with the same employer. By mutual agreement, unused leave may be carried over — it cannot simply be forfeited or paid out in lieu while employment continues. Cyprus also observes roughly 14 public holidays per year (the precise count can vary slightly with government proclamations); these are paid days off that sit outside your annual leave entitlement.\n\nFor a net-pay breakdown on your salary, use the social-insurance-calculator at /tools/social-insurance-calculator alongside the taxes-for-expats guide.",
			},
			{
				heading: "Social Insurance and GHS Deductions",
				body: `Every employed person in Cyprus must contribute to two statutory schemes, and both appear on your payslip as deductions.\n\nFirst, the Social Insurance Fund: employees pay 8.8% of gross salary, matched by an equal 8.8% from the employer. Second, the General Health System (GHS/GeSY): employees pay 2.65% of gross salary, with employers paying 2.9%. Your combined statutory employee deduction is therefore approximately 11.45% of gross pay.\n\nBoth schemes apply to capped earnings. For Social Insurance, the maximum insurable earnings cap is ${eur(SI_MAX_INSURABLE_ANNUAL)} a year (${eur(SI_MAX_INSURABLE_MONTHLY)} a month) for 2026; it is revised each January. Once your earnings exceed this cap in a calendar year, no further Social Insurance is deducted for the remainder of that year. The GHS cap is €180,000 per year, which the vast majority of employees will not reach.\n\nYour employer also pays additional contributions that do not appear as deductions on your payslip but form part of your total employment cost: a Social Cohesion Fund levy, a Redundancy Fund contribution, and a Human Resource Development levy. These are the employer's cost, not yours, but they explain why your total cost to the company is higher than your gross salary.\n\nIncome tax is calculated separately; non-domiciled residents may qualify for significant exemptions; see the taxes-for-expats guide. If you are considering self-employment rather than employment, contribution rates and rules differ substantially; see the self-employed-tax-cyprus guide. For a live take-home pay calculation on any gross salary, use the social-insurance-calculator at /tools/social-insurance-calculator.`,
			},
			{
				heading: "Notice Periods, Probation and Termination",
				body: "The Transparent and Predictable Working Conditions Law of 2023 introduced a general rule that probationary periods should not exceed six months. During a valid probationary period, an employer may dismiss you without giving a reason and without serving a notice period — but dismissal remains unlawful if it is discriminatory, retaliatory, or in breach of other mandatory protections such as those covering pregnancy.\n\nOnce you have completed 26 weeks of continuous employment, you gain statutory protection against unfair dismissal. After that threshold, minimum statutory notice scales with your length of service under the Termination of Employment Law:\n\n26–51 weeks of service: 1 week\n52–103 weeks (1–2 years): 2 weeks\n104–155 weeks (2–3 years): 4 weeks\n156–207 weeks (3–4 years): 5 weeks\n208–259 weeks (4–5 years): 6 weeks\n260–311 weeks (5–6 years): 7 weeks\n312 weeks or more (6+ years): 8 weeks\n\nYour contract may specify longer notice periods, which take precedence; no contract may reduce the statutory minimums. Employers may offer payment in lieu of notice rather than requiring you to work the full period. Unfair dismissal claims must be filed with the Industrial Disputes Tribunal within a limited window (commonly cited as 12 months) of the termination date.\n\nIf you are made redundant after at least 104 weeks (two years) of continuous employment, you may be entitled to a redundancy payment from the state Redundancy Fund rather than directly from your employer. Compensation scales with tenure and is subject to statutory weekly wage limits. Consult the Department of Labour Relations or a qualified employment lawyer to confirm your eligibility and the applicable amount.",
			},
			{
				heading: "Maternity, Paternity and Other Leave",
				body: "Cyprus provides statutory leave well beyond annual holidays.\n\nMaternity leave is 22 weeks (26 for a third or later child), with a compulsory portion around the birth. Part of the leave may be taken before your expected due date. Maternity benefit is funded by the Social Insurance Fund rather than your employer, and is subject to your contributions history and statutory rate limits. Pregnant employees and those on maternity leave are strongly protected from dismissal; redundancy during this period is unlawful except in very limited circumstances. In the case of multiple births, premature delivery, or medical complications, additional leave may be granted on production of a medical certificate.\n\nPaternity leave entitles fathers to two consecutive weeks of paid leave, to be taken around the child's birth. Eligibility generally requires a period of continuous employment with the current employer. Paternity benefit is also paid through the Social Insurance Fund.\n\nParental leave allows each parent a block of unpaid leave per child for children under eight years of age (or older where the child has a disability), with a cap on how much may be taken in any single year. This leave is unpaid at the statutory level, though some collective agreements or individual contracts provide for partial pay, check your contract and any applicable collective agreement.\n\nOn sick leave, your employer is typically responsible for the first days of any absence, after which the Social Insurance Fund pays sickness benefit (subject to medical certification and contribution requirements) up to a statutory maximum per illness.\n\nFor day-to-day healthcare access under the General Health System, ensure your GHS registration is in order, the yellow-slip-meu1-guide covers the registration process for EU and non-EU arrivals alike.",
			},
		],
		faqs: [
			{
				q: "Is the 13th salary mandatory in Cyprus?",
				a: "Not by statute for most private-sector workers. It becomes legally obligatory in three situations: your employment contract explicitly provides for it; your sector collective agreement requires it; or your employer has paid it consistently enough over the years to create an implied contractual right under the Protection of Wages Law. Cyprus labour courts have upheld this implied-right principle repeatedly. Before accepting a job offer, ask in writing whether a 13th salary is paid, on what basis, and when — and get the answer included in your contract.",
			},
			{
				q: "When do I gain unfair dismissal protection?",
				a: "Statutory protection under the Termination of Employment Law begins after 26 weeks (approximately six months) of continuous employment with the same employer. The 2023 Transparent and Predictable Working Conditions Law also set a general six-month cap on probationary periods. During a valid probationary period, an employer may dismiss you without giving a reason or serving notice — but dismissal that is discriminatory or retaliatory is unlawful at any stage of employment. Claims are filed with the Industrial Disputes Tribunal within the statutory time limit from the termination date.",
			},
			{
				q: "How much will be deducted from my salary for social insurance and health?",
				a: `Employees pay 8.8% of gross salary to the Social Insurance Fund and 2.65% to the General Health System (GHS/GeSY), totalling approximately 11.45% combined. The Social Insurance deduction applies only up to a maximum insurable earnings cap (${eur(SI_MAX_INSURABLE_ANNUAL)} a year, ${eur(SI_MAX_INSURABLE_MONTHLY)} a month, for 2026). Once you pass this annual cap, no further Social Insurance is deducted for the rest of that calendar year. The GHS deduction applies up to €180,000 per year. Income tax is calculated separately. Use the social-insurance-calculator at /tools/social-insurance-calculator for a live net-pay breakdown on any gross figure.`,
			},
			{
				q: "What is the national minimum wage in Cyprus in 2026?",
				a: "From 1 January 2026, the minimum is €979 gross per month for employees in their first six months with an employer, rising to €1,088 gross per month after six months of continuous service with that employer. These rates were set by a Council of Ministers decree in December 2025. Workers in hotels and catering, domestic service, agriculture, and maritime employment are excluded from this regime and covered by sector-specific rules or collective agreements. The figures apply to full-time employment; part-time minimum pay is pro-rated.",
			},
		],
	},
	{
		slug: "getting-married-in-cyprus",
		datePublished: "2026-07-14",
		dateModified: "2026-07-14",
		sources: [
			{
				label: "Limassol Municipality: Civil weddings (accessed 2026-10-12)",
				url: "https://www.limassol.org.cy/en/civil-weddings",
			},
			{
				label: "Marriage Law 104(I)/2003, cylaw (accessed 2026-10-12)",
				url: "https://www.cylaw.org/nomoi/enop/non-ind/2003_1_104/full.html",
			},
		],
		category: "family",
		title: "Getting Married in Cyprus (2026 Guide)",
		description:
			"How to get married in Cyprus in 2026: civil ceremony steps, required documents, ordinary vs special licence, fees and same-sex civil partnerships.",
		sections: [
			{
				heading: "Why Couples Choose Cyprus — and Who Can Marry There",
				body: "Cyprus is one of Europe's most popular wedding destinations, and it is easy to understand the appeal. The island offers a warm Mediterranean climate, photogenic settings ranging from clifftop sea views to whitewashed village squares, and a legal framework that is open to couples from anywhere in the world. No prior residence in Cyprus is required for a civil marriage: neither party needs to have lived on the island beforehand. Both partners do need to be physically present in Cyprus when they attend the Marriage Officer at their chosen municipality, and you should book an appointment with the municipality in advance.\n\nUnder the Marriage Law of 2003 (104(I)/2003), the minimum age is 18. Persons under eighteen need parental consent, and the rules for 16 and 17 year olds should be verified against the Marriage Law text or with the municipality before you plan. Couples need not be Cypriot citizens, EU nationals, or long-term residents. Foreign nationals are free to choose any municipality on the island.\n\nFor those wishing to marry in a Greek Orthodox church, check the requirements with the parish or the Church of Cyprus well in advance, as the church has its own documentation requirements separate from the civil procedure. This guide focuses on the civil route, which is by far the most popular choice among international couples and expat residents alike.",
			},
			{
				heading: "Ordinary vs Special (Express) Marriage Licence",
				body: "Once you and your partner have arrived in Cyprus and submitted your Notice of Marriage to the Marriage Officer at your chosen municipality, there are two procedural pathways: the ordinary (standard) route and the special procedure (special licence) route.\n\nUnder the ordinary procedure, the ceremony can be celebrated at least 15 days after the notice is given (confirm with the municipality). This public notice period is a safeguard giving any person who knows of a lawful impediment the opportunity to come forward. The notice is valid for a limited period (reportedly three months); ask the Marriage Officer how long you have to hold the ceremony. The fee for the ordinary procedure is €128 for a Notice of Marriage (Limassol Municipality, Oct 2026).\n\nUnder the special procedure (special licence), couples apply to the Marriage Officer for an abbreviated process that allows the ceremony to take place within a few days, subject to the Marriage Officer's approval and availability. The fee for the special procedure is €282 (Limassol Municipality, Oct 2026).\n\nFees can vary between municipalities. An additional charge of €130 (Limassol Municipality) applies to ceremonies held on Saturdays or outside normal working hours. Always confirm the exact current fee schedule directly with the municipal office you choose before finalising your plans.",
			},
			{
				heading: "Documents You Need — Apostille and Translation",
				body: "Gathering the correct documentation well in advance is the most time-consuming part of the process, particularly for couples coming from outside Cyprus. Bring original documents and ask the municipality which copies it also needs. The core requirements are as follows.\n\nValid passports: both parties need a valid passport. Ensure your passport remains valid well beyond your ceremony date; check the specific requirement with your municipality.\n\nFull birth certificates: these must name both parents. Limassol Municipality states that documents must be drafted or translated into Greek or English and validated by the competent authority or embassy of the issuing country (apostille or embassy legalisation). Ask the municipality which applies to your country.\n\nCertificate of No Impediment (CNI) or single-status certificate: each party must provide an official document from their home country confirming they are free to marry. British nationals typically obtain a statutory declaration sworn before a UK solicitor, or a CNI issued through the General Register Office. CNIs are generally valid for a limited period from the date of issue, so time your application carefully and check the validity period with the municipality. These documents must also be validated and translated where required.\n\nDivorce decree or death certificate: if either party has previously been married, you must present the document legally ending that marriage, a decree absolute in the case of divorce or a death certificate in the case of widowhood, with the same validation and translation requirements.\n\nIt is advisable to engage a Cyprus-based wedding planner or legal professional to verify your document pack meets the requirements of your chosen municipality before you travel, as individual offices occasionally request additional supporting material.",
			},
			{
				heading: "The Step-by-Step Process and Fees",
				body: "With your documents prepared, here is how the civil marriage process unfolds in practice.\n\nStep 1: Prepare documents at home (allow several weeks before the ceremony). Obtain validated and, where required, translated versions of all required certificates. Allow generous lead time: apostille services and translations can each take several weeks, and your Certificate of No Impediment may only be valid for a limited window.\n\nStep 2: Arrive in Cyprus. Both parties must be physically present on the island before the notice can be given. Book an appointment with the municipality of your choice.\n\nStep 3: Attend the Marriage Officer together. Go in person to the municipal offices of your chosen town. Limassol, Paphos and Larnaca are popular choices. Both of you must attend, present all original documents, and sign the joint Notice of Marriage, making a sworn declaration that no lawful impediment exists.\n\nStep 4: Wait out the notice period. For the ordinary procedure, the ceremony is at least 15 days after the notice is given. For the special procedure, the ceremony can take place within a few days, subject to the Marriage Officer's approval and availability. Confirm the precise timeline with your municipality.\n\nStep 5: The ceremony. Bring witnesses as required by the municipality (usually two) to sign the marriage register. Ceremonies can be conducted in English or Greek; confirm language arrangements with the municipality.\n\nStep 6: Collect your marriage certificate. The Marriage Officer issues this on or shortly after the ceremony. Certified copies can also be obtained from the authorities at a later date for a small fee.",
			},
			{
				heading: "Same-Sex Civil Partnerships in Cyprus",
				body: "The Civil Partnership (Civil Union) Law (184(I)/2015) came into force in December 2015 and applies to same-sex and opposite-sex couples who choose civil partnership as the legal form of their union. Civil partners have rights broadly equivalent to those of married couples, with adoption the main exception. For the current registration procedure and required documents, see the Civil Registry (moi.gov.cy).\n\nCyprus does not currently recognise same-sex marriage (as of Oct 2026, Republic of Cyprus), and civil partnerships registered in other countries are not automatically treated as a Cyprus civil partnership. Couples should take legal advice in their home jurisdiction to understand how a Cyprus civil partnership will be recognised there.",
			},
			{
				heading:
					"After the Wedding — Certificate, Recognition Abroad and Name Change",
				body: "The Marriage Officer will issue your official Cyprus marriage certificate at or shortly after the ceremony. If you need an English translation, for example to register the marriage in your home country, ask the municipality what it issues and commission a certified translation if needed before you leave the island.\n\nA Cyprus civil marriage is a legally valid marriage under the law of the Republic of Cyprus, an EU member state. It is generally recognised throughout the European Union and in most countries worldwide. However, recognition is not automatic everywhere. Many countries require you to register or notify a local civil registry, consulate, or government authority on your return. British nationals should consult the General Register Office and the Foreign, Commonwealth and Development Office for guidance on registering an overseas marriage; US nationals should contact the State Department or their nearest embassy. Obtaining an apostille on your Cyprus marriage certificate before leaving the island can simplify this process considerably.\n\nFor those relocating to Cyprus after the ceremony and needing to understand how married status affects residency documentation, the yellow-slip-meu1-guide covers registration for EU nationals, and the moving-to-cyprus-from-uk guide addresses documentation for British nationals specifically.\n\nFor name changes, the procedure varies by nationality. You will typically need certified copies of your marriage certificate, and in some cases an apostilled, translated version, to update your passport, driving licence, bank accounts, and employer records. If you hold a private health insurance policy on the island, the private-health-insurance-cyprus guide is a useful reference when notifying your insurer of a name or marital-status change.",
			},
				{
					heading: "Sources",
					body: "Limassol Municipality, Civil weddings: https://www.limassol.org.cy/en/civil-weddings (accessed 2026-10-12). Marriage Law 104(I)/2003 (cylaw): https://www.cylaw.org/nomoi/enop/non-ind/2003_1_104/full.html (accessed 2026-10-12). Civil Partnership Law 184(I)/2015 is cited but its text has not been checked for this guide; see the Civil Registry (moi.gov.cy).",
				},
		],
		faqs: [
			{
				q: "Do I need to live in Cyprus before I can get married there?",
				a: "No prior residence is required. Both parties need to be physically present in Cyprus to attend the Marriage Officer together and submit the Notice of Marriage. Plan to be in Cyprus for the 15-day notice period (Limassol Municipality advises about 20 days) or use the special procedure.",
			},
			{
				q: "How long do I need to stay in Cyprus for the whole process?",
				a: "It depends on the procedure. With the ordinary notice, the ceremony can take place at least 15 days after the notice is given, and Limassol Municipality advises staying about 20 days, so allow around three weeks in total. With the special procedure, the ceremony can take place within a few days, subject to the Marriage Officer's approval and availability. Confirm the exact timeline with your chosen municipality.",
			},
			{
				q: "Can I skip the 15-day waiting period?",
				a: "Possibly, by applying for the special procedure (special licence) when you submit your Notice of Marriage. This allows the ceremony within a few days, subject to the Marriage Officer's approval and availability. The fee is €282 for the special procedure, compared with €128 for the ordinary procedure (Limassol Municipality, Oct 2026). Confirm current fees directly with the municipality, as they are subject to change.",
			},
			{
				q: "What is a Certificate of No Impediment and where do I get one?",
				a: "A Certificate of No Impediment (CNI), also called a single-status certificate or freedom-to-marry certificate, is an official document from your home country confirming you are legally free to marry. British nationals can obtain one from the General Register Office or by swearing a statutory declaration before a UK solicitor. Documents must be in Greek or English and validated by the issuing country (apostille or embassy legalisation); ask the municipality which applies. CNIs are typically valid for a limited period from the date of issue, so plan your application timeline accordingly.",
			},
			{
				q: "Do both partners need to attend in person to give notice?",
				a: "Yes. Both parties must appear together in person before the Marriage Officer at the chosen municipality to sign the joint Notice of Marriage and make their sworn declarations. Book an appointment with the municipality in advance.",
			},
			{
				q: "Can same-sex couples marry or form a civil partnership in Cyprus?",
				a: "Cyprus does not currently recognise same-sex marriage (as of Oct 2026, Republic of Cyprus). However, same-sex couples may register a civil partnership under the Civil Partnership Law (184(I)/2015), which gives rights broadly equivalent to marriage, with adoption the main exception. For the current registration procedure, see the Civil Registry (moi.gov.cy).",
			},
			{
				q: "Will my Cyprus marriage be recognised in my home country?",
				a: "In most cases, yes. A Cyprus civil marriage is valid under EU law and is widely recognised internationally. However, your home country may require you to register the marriage with a local civil registry or government authority on your return. British nationals should check with the General Register Office; US nationals should consult the State Department or their nearest embassy. Obtaining an apostille on your Cyprus marriage certificate before you leave the island will make this registration process easier.",
			},
		],
	},
	{
		slug: "international-school-fees-cyprus",
		datePublished: "2026-07-14",
		dateModified: "2026-10-02",
		lastChecked: "2026-10-02",
		sources: [
			HT_SRC.heritageFees,
			HT_SRC.foleysFees,
			HT_SRC.grammarFees,
			HT_SRC.ispFees,
			HT_SRC.aalFees,
		],
		category: "family",
		title: "International School Fees in Cyprus 2026, by Age and City",
		description:
			"International school fees in Cyprus in 2026: about €4,000 in nursery to over €19,000 at IB schools, with bands by age, fees by city and 15 to 30% extras.",
		sections: [
			{
				heading: "What International School Really Costs",
				body: "The headline figure most parents ask about is annual tuition, and in Cyprus it varies enormously, from roughly €4,000 in nursery at a modestly priced English-medium school to well over €19,000 at a senior International Baccalaureate school. As a broad planning guide, indicative annual tuition bands are: early years (nursery and kindergarten) roughly €4,000–€7,500; primary (ages 6–11) approximately €5,500–€10,000, rising year by year; lower secondary approximately €7,500–€12,000; and upper secondary or sixth form approximately €9,000–€14,000, or significantly higher at full IB-continuum schools.\n\nThese bands have risen noticeably since 2022, driven in large part by a substantial wave of relocating families from Russia, Ukraine, Israel, and Western Europe, which has expanded demand sharply across the island. Limassol has felt this most acutely, but Paphos has also seen increased competition for places and upward pressure on fees.\n\nEvery school sets its own fee schedule, updates it each year, and charges different rates by year group. The figures above are deliberately broad indicative ranges, not quoted prices, and fees change annually. Before committing to any school, always request the current published fee schedule directly from the admissions office; do not rely on third-party listings, which may be out of date.\n\nPublic school is free and covers school-age children, but instruction is predominantly in Greek; the schools-in-cyprus guide explains when the state system is a realistic option for expat children. The school-finder tool at /tools/school-finder lets you filter by city and school stage to build a shortlist before you begin approaching schools.",
			},
			{
				heading: "Fees by City: Limassol, Larnaca and Paphos",
				body: `Limassol has the island's densest cluster of English-medium private schools. Heritage Private School (Palodia) is ${feeRange(FEES_HERITAGE)} in 2026-27, depending on stage. Foley's (Agios Athanasios) sits broadly in the €7,500–€12,600 range. The Grammar School Limassol is ${feeRange(FEES_GRAMMAR_LIMASSOL)} for non-Cypriot pupils (${feeRange(FEES_GRAMMAR_LIMASSOL_CYPRIOT)} for Cypriot citizens). Logos School of English Education is among the more affordable options, broadly €3,000–€7,500. The Island Private School, a leading full IB Continuum school, charges significantly more, with senior fees rising to around €16,000–€19,000.\n\nIn Paphos, the International School of Paphos is the most established option, known for competitive fees relative to quality. Lumio Private School, which opened recently and holds IB authorisation, is indicatively €8,500–€14,000. TLC Private School (Peyia) is broadly €4,000–€8,500. In Larnaca, the American Academy and PASCAL serve the expat community. Other figures above are approximate: contact each school directly for its current fee schedule.`,
			},
			{
				heading: "Beyond Tuition: The Hidden Extras",
				body: "Tuition is the starting point, not the full bill. Families regularly discover several layers of additional cost once they receive a complete fee schedule, and the gap between headline tuition and actual annual spend can be substantial.\n\nRegistration and deposits: most schools charge a non-refundable application or assessment fee (typically in the low tens to low hundreds of euros depending on year group), followed by an enrolment deposit on acceptance (often several hundred euros). Deposits may be recoverable at the end of schooling but are commonly forfeited if you withdraw without adequate notice — always read the withdrawal and notice policy carefully before paying a deposit or signing any agreement.\n\nUniforms: most English-medium private schools require a full branded uniform including sports kit. First-year outlay can easily be €200–€500 or more, with items needing replacement as children grow. Some schools supply uniforms in-house; others use approved external suppliers.\n\nSchool transport: a school bus pass typically costs in the range of €800–€2,000 a year depending on route and provider, and is a significant fixed cost for families not within walking distance.\n\nLunches and canteen: some schools include canteen access in the fee structure; others charge separately at a few euros per day.\n\nExternal examination entries: at IGCSE, A-level, or IB level, families typically pay a per-subject entry fee. A student sitting eight to ten subjects can face several hundred to a couple of thousand euros in examination costs in an exam year.\n\nSchool trips, residential visits, and after-school clubs are charged on top. When these are added up, total annual spend routinely runs 15–30% above the headline tuition figure — a material difference that should be factored into any budget from the outset.",
			},
			{
				heading: "Curricula and What You Are Paying For",
				body: "The curriculum on offer is a key driver of both fees and school culture. Understanding what you are buying explains why two schools in the same city can differ by several thousand euros a year.\n\nThe British Cambridge pathway — IGCSEs in Years 10 and 11 followed by A-levels in Years 12 and 13 — is by far the most common model in Cyprus. Schools following this route prepare students well for UK universities and are understood by admissions offices across Europe and internationally. Most of the schools named in this guide follow this pathway, either via Cambridge International or Edexcel as the examining board.\n\nThe International Baccalaureate (IB) is available at a smaller number of authorised schools, including The Island Private School in Limassol, PASCAL International Education, and Lumio Private School in Paphos. The IB Diploma is globally recognised and particularly valued by North American universities, but it carries a meaningful premium — schools commonly add a specific IB surcharge on top of regular sixth-form tuition for the Diploma years.\n\nAmerican curricula are offered at American Academy branches in Limassol and Larnaca — a good fit for families on the US college-preparation track.\n\nSeveral schools combine the British pathway with the Cypriot Apolytirion certificate, which is required for entry to local universities, and add Greek and local subjects to the timetable. The schools-in-cyprus guide covers individual school characteristics and admissions processes in further detail.",
			},
			{
				heading: "Waiting Lists, Capacity and Applying Early",
				body: "Demand for English-medium private schooling in Cyprus — particularly in Limassol — has outpaced the supply of places in recent years, and families who arrive without a confirmed school offer can face weeks or months of uncertainty.\n\nLimassol is where competition is fiercest. The city absorbed the largest share of the post-2022 relocation wave, and popular year groups — particularly early secondary years at well-regarded schools — can fill rapidly. Heritage, Foley's, and The Grammar School Limassol have all seen pressure in sought-after year groups. Some smaller, lower-fee schools are traditionally oversubscribed to such a degree that very early registration is the norm; long waiting lists in certain year groups are well documented, and one newer school reportedly had a queue of parents seeking enrolment within its first year of opening.\n\nNewer schools and expanded campuses have added capacity across the island, but demand continues to run ahead of supply, particularly at secondary level.\n\nThe advice from admissions offices and relocation specialists is consistent: apply as early as possible, ideally nine to twelve months before your target September entry. If you are relocating to Limassol, apply before you have confirmed housing — schools generally accept applications based on intended area of residence. Apply to two or three schools simultaneously, as you can only accept one offer.\n\nFor mid-year moves, places are harder still; mid-year admission is at each school's discretion. The school-finder tool at /tools/school-finder, alongside the best-areas-to-live-cyprus guide, can help you align neighbourhood choice with school availability from the outset.",
			},
			{
				heading: "Budgeting and Paying Fees",
				body: "Most English-medium private schools in Cyprus offer structured payment options rather than requiring full annual tuition upfront. Common arrangements include payment in two instalments (typically September and January), three instalments (September, December, and March), or monthly payments across the nine-month school year. Some schools extend this to twelve equal monthly payments. Many schools grant a modest early-payment discount — often around 2–3% — for full annual settlement by a deadline in late summer.\n\nSibling discounts are widespread: a second child typically attracts a reduction on tuition and a third child a larger reduction again, though policies vary between schools. It is worth asking the admissions office for the full sibling discount schedule before committing, particularly if you have two or more children of school age.\n\nTo build a realistic first-year budget, start with annual tuition and add: registration and assessment fees (one-off), the enrolment deposit, annual transport, uniform (front-loaded in year one), canteen lunches, after-school clubs and activities, and — from secondary level — external examination entry fees. A family with a secondary-aged child at a mid-range Limassol school might realistically budget €12,000–€16,000 all-in for year one (including one-off enrolment costs), and somewhat less in subsequent years. Higher-priced IB schools, or families with multiple children, should budget considerably more.\n\nScholarships and bursaries exist at a small number of schools but are limited in number and competitive. Ask each school directly about merit-based or means-tested support. For help comparing options by location and stage before requesting fee schedules, use the school-finder tool at /tools/school-finder.",
			},
		],
		faqs: [
			{
				q: "How much does it cost to send a child to an international school in Cyprus?",
				a: "Annual tuition at English-medium private schools in Cyprus ranges indicatively from about €4,000 in early years at a modestly priced school to over €19,000 at a senior IB school. Primary typically falls in the €5,500–€10,000 range; secondary €7,500–€14,000 or higher. Every school sets its own fees and updates them annually, so always request the current schedule directly from the admissions office rather than relying on third-party listings.",
			},
			{
				q: "Which city in Cyprus has the most affordable international school fees?",
				a: "Paphos tends to offer competitive fees — the International School of Paphos is among the more affordable well-regarded English-medium options on the island, and TLC Private School in Peyia also offers reasonable rates. Larnaca has options at the lower end of the mid-range too. Limassol schools generally carry fees that reflect the city's popularity and higher cost of living, though more modestly priced options such as Logos School of English Education do exist there.",
			},
			{
				q: "Is there a waiting list for international schools in Limassol?",
				a: "Yes, and it is a genuine constraint. Popular year groups at Heritage, Foley's, and the Grammar School Limassol can fill well ahead of September. Some lower-fee schools have traditionally had waiting lists stretching several years. Families should aim to apply nine to twelve months before the September start they are targeting and should apply to more than one school simultaneously. The school-finder tool at /tools/school-finder can help you identify all viable options in your area.",
			},
			{
				q: "What costs should I budget for on top of tuition?",
				a: "Key additional costs include: an application or assessment fee, an enrolment deposit on acceptance (sometimes non-refundable), branded school uniform (€200–€500 or more in year one), school bus transport (roughly €800–€2,000 a year), canteen lunches where not included, external IGCSE or A-level exam entry fees, school trips, and after-school clubs and activities. Total additional costs routinely add 15–30% on top of the headline tuition figure.",
			},
			{
				q: "Can private school fees in Cyprus be paid in monthly instalments?",
				a: "Yes. Most Cyprus private schools offer structured payment plans — commonly two or three instalments per year, or monthly payments across the school year. Some schools offer twelve equal monthly payments. Settling the full annual fee upfront by the late-summer deadline usually earns a small discount of around 2–3%. Confirm the available payment options with the admissions office when you receive the fee schedule, as terms differ between schools.",
			},
			{
				q: "What curriculum do most international schools in Cyprus offer?",
				a: "The British Cambridge pathway (IGCSEs followed by A-levels) is by far the most common. A smaller number of schools hold IB authorisation, including The Island Private School in Limassol, PASCAL International Education, and Lumio Private School in Paphos. American-curriculum schools operate in Limassol and Larnaca. The schools-in-cyprus guide covers curriculum options in detail.",
			},
		],
	},
	{
		slug: "finding-tradespeople-cyprus",
		datePublished: "2026-10-04",
		dateModified: "2026-10-04",
		lastChecked: "2026-10-04",
		sources: [
			{
				label:
					"Business in Cyprus: Electrical services professionals",
				url: "https://www.businessincyprus.gov.cy/business-sectors/electrical-services-professionals/",
			},
			{
				label:
					"Business in Cyprus: Installer of technical systems of buildings (natural person)",
				url: "https://www.businessincyprus.gov.cy/business-sectors/installer-of-technical-systems-of-buildings-by-natural-person/",
			},
			{
				label: "Department of Labour Inspection (Ministry of Labour)",
				url: "https://www.mlsi.gov.cy/mlsi/dli/dliup.nsf/pagemc_en/pagemc_en",
			},
			{
				label: "Consumer Protection Service: Contact us",
				url: "https://consumer.gov.cy/en/contact-us",
			},
		],
		category: "property",
		title: "Finding a Tradesperson in Cyprus: Licences, Checks and Quotes",
		description:
			"Which trades need a licence in Cyprus, how to check an electrician, air conditioning or gas installer before you hire, how to handle quotes and payment, and where to complain.",
		sections: [
			{
				heading: "Who Needs a Licence",
				body: "Not every trade is regulated the same way. Three are worth knowing about before you hire for work at home.\n\nElectricians: according to the Cyprus government's business portal, no unregistered individual or company can carry out electrical work. An electrician must hold a Certificate of Competence and an annual Registration Certificate, which is valid until 31 December of the year it is issued. The registration is issued by the Department of Electrical and Mechanical Services. A certificate from an earlier year is therefore out of date.\n\nAir conditioning, heating, ventilation and hot-water installers: installers of the technical systems of buildings need a registration certificate from the Energy Service of the Ministry of Energy, Commerce and Industry, which keeps the Registry of installers.\n\nLPG (gas) installers: these must be approved by the Chief Inspector of the Department of Labour Inspection.\n\nWe have not found a public lookup of licensed electricians, so the check below relies on asking to see the paperwork.",
			},
			{
				heading: "How to Check Before You Hire",
				body: "Ask first, before any work starts.\n\nFor an electrician, ask to see the Certificate of Competence and the registration certificate for the current year. For air conditioning, heating or hot-water work, ask for the installer's Energy Service registration. For anything involving gas, use an approved LPG installer.\n\nCheck that the business has a real website or office, a phone number that answers and a name you can write down. Ask what work they will do themselves and whether anyone else will be on site.\n\nThe businesses in our home services directory (/sections/home-services/) were each checked on their own website on 4 October 2026. That is not an endorsement and it is not a licence check, so the questions above still apply to every one of them.",
			},
			{
				heading: "Quotes and Payment Tips",
				body: "Get a written quote that describes the work, the materials and what is and is not included. For larger jobs, ask for two or three quotes and compare like with like.\n\nAgree the scope and timing in writing before work begins, and keep messages, quotes and receipts in one place. Be wary of anyone who asks for the full amount upfront; paying in stages as work is completed is safer for you. Ask for a receipt or invoice for every payment.\n\nIf the price changes during the job, ask for the change in writing before you agree to it.",
			},
			{
				heading: "If Something Goes Wrong",
				body: "Start by raising the problem with the tradesperson in writing, with photos and a copy of the quote or invoice.\n\nFor consumer complaints, contact the Consumer Protection Service. Its Consumer Helpline is 1429, and contact details are on the Service's website, consumer.gov.cy. If the work involved an unregistered electrician or installer, the registering body named above is the place to ask about it.\n\nWe have not verified any specific legal remedies, so for a larger dispute speak to a lawyer.",
			},
		],
		faqs: [
			{
				q: "Does an electrician in Cyprus need to be registered?",
				a: "Yes. According to the Cyprus government's business portal, no unregistered individual or company can carry out electrical work. They must hold a Certificate of Competence and an annual Registration Certificate valid until 31 December of the year issued.",
			},
			{
				q: "Who registers air conditioning and heating installers?",
				a: "Installers of heating, cooling, ventilation and hot-water systems need a registration certificate from the Energy Service of the Ministry of Energy, Commerce and Industry, which keeps the Registry of installers.",
			},
			{
				q: "Who can install LPG gas systems?",
				a: "LPG installers must be approved by the Chief Inspector of the Department of Labour Inspection. Ask to see the approval before any gas work starts.",
			},
			{
				q: "Where do I complain about a tradesperson?",
				a: "Contact the Consumer Protection Service. The Consumer Helpline is 1429.",
			},
		],
	},
	{
		slug: "expats-in-larnaca",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "CYSTAT: Census of Population 2021, final results (9 August 2024)",
				url: "https://census.cystat.mof.gov.cy/Announements/09%20%ce%91%cf%85%ce%b3%ce%bf%cf%8d%cf%83%cf%84%ce%bf%cf%85%202024%20%ce%91%ce%a0%ce%9f%ce%93%ce%a1%ce%91%ce%a6%ce%97%20%ce%a0%ce%9b%ce%97%ce%98%ce%a5%ce%a3%ce%9c%ce%9f%ce%a5%202021%20-%20%ce%a4%ce%95%ce%9b%ce%99%ce%9a%ce%91%20%ce%91%ce%a0%ce%9f%ce%a4%ce%95%ce%9b%ce%95%ce%a3%ce%9c%ce%91%ce%a4%ce%91.pdf",
			},
			{
				label: "Diocese of Cyprus and the Gulf: churches in Cyprus",
				url: "https://www.cypgulf.org/cyprus-churches/",
			},
			{
				label: "St Helena's Church, Larnaca",
				url: "http://sainthelenaschurch.com/",
			},
			{
				label: "Larnaca Hash House Harriers",
				url: "https://sites.google.com/view/larnaca-hash-house-harriers/the-larnaca-hash",
			},
			{
				label: "Dhekelia Hash House Harriers",
				url: "https://dhekelia-h3.com/",
			},
			{
				label: "Larnaka Tennis Club",
				url: "https://larnakatennisclub.com/",
			},
			{
				label: "Toastmasters: Limassol Toastmasters Club",
				url: "https://www.toastmasters.org/Find-a-Club/00001768-00001768",
			},
		],
		category: "lifestyle",
		title: "Expats in Larnaca: Groups, Clubs and an English Church",
		description:
			"How many foreigners live in Larnaca, the online groups to join first, clubs that welcome newcomers every week, the English-language Anglican church and where to find services.",
		sections: [
			{
				heading: "Short Answer",
				body: "About 1 in 5 people in Larnaca district are not Cypriot citizens. The 2021 census counted 155,765 residents in the district, and 19.2% held a foreign citizenship, slightly below the 22.1% for Cyprus as a whole.\n\nTo meet people fast: join the Expats in Larnaca Facebook group, go to one Monday walk or run with the Larnaca Hash House Harriers, and, if you want an English-language church, try the Sunday 10:00 service at St Helena's Anglican Church. Every group below was checked on its own website on 11 December 2026.",
			},
			{
				heading: "Online Groups to Join First",
				body: "Expats in Larnaca is the city's main Facebook group for English-speaking residents. Newcomers use it to ask about rentals, schools, doctors and paperwork, and most members answer questions posted before you arrive.\n\nUkrainian families can follow Obiimy Cyprus, the public Telegram channel of a Ukrainian cultural centre in Larnaca that posts community events.\n\nFor groups by nationality and island-wide chats on WhatsApp, Telegram and Meetup, see our expat community directory: /sections/expat-communities/",
			},
			{
				heading: "Clubs That Welcome Newcomers",
				body: "Larnaca Hash House Harriers: a family-friendly club running since 1987, with trails for runners and walkers. It meets on Mondays.\n\nDhekelia Hash House Harriers: a weekly Wednesday run within about 20 km of Dhekelia, east of Larnaca. Founded in 1967, it calls itself the oldest hash in Europe, and the venue is sent by email each week.\n\nLarnaka Tennis Club: the city's tennis club, open to new members.\n\nThe Cyprus Strollers: an island-wide hiking club whose walks often start within an easy drive of Larnaca.\n\nThere is no Toastmasters public-speaking club in Larnaca that we could find; the nearest is Limassol Toastmasters, which meets in Mesa Geitonia, Limassol.\n\nMore teams and clubs: /sections/sports-clubs/",
			},
			{
				heading: "English-Language Church",
				body: "St Helena's Church is the Anglican church in Larnaca and part of the Diocese of Cyprus and the Gulf. Its Sunday service is Holy Communion at 10:00 (as listed on the church's website in December 2026; check before you go, as times change around holidays).\n\nOther faiths and languages are listed in our religious services directory: /sections/religious-services/",
			},
			{
				heading: "Next Steps",
				body: "Once you know people, the next questions are usually where to live and who to call. Compare the districts in [best areas to live in Cyprus](/guides/best-areas-to-live-cyprus/), find English-speaking help in [accountants](/sections/accountants/) and [immigration lawyers](/sections/immigration-lawyers/), and look for ways to give back in [volunteering](/sections/volunteering/).",
			},
		],
		faqs: [
			{
				q: "How many expats live in Larnaca?",
				a: "The 2021 census counted 155,765 residents in Larnaca district, and 19.2% held a non-Cypriot citizenship, about 30,000 people. Across Cyprus the share was 22.1%.",
			},
			{
				q: "How do I meet people in Larnaca?",
				a: "Join the Expats in Larnaca Facebook group, then go to one in-person club. The Larnaca Hash House Harriers meet on Mondays with trails for both runners and walkers, and the Dhekelia Hash runs on Wednesdays.",
			},
			{
				q: "Is there an English-speaking church in Larnaca?",
				a: "Yes. St Helena's Church is the Anglican church in Larnaca, part of the Diocese of Cyprus and the Gulf. Its Sunday service is Holy Communion at 10:00, as listed on its website in December 2026.",
			},
			{
				q: "Is there a Toastmasters club in Larnaca?",
				a: "We could not find one. The nearest English-speaking club is Limassol Toastmasters, which meets in Mesa Geitonia, Limassol.",
			},
		],
	},
	{
		slug: "english-speaking-therapists-cyprus",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Cyprus Psychological Association: list of member psychologists",
				url: "https://cypsa.org.cy/gia-to-koino/psycologist-list/",
			},
			{
				label: "Cyprus Psychologists Registration Board: register of registered psychologists",
				url: "https://www.seps.org.cy/en/mitroa/mitroo-engegrammenon-psychologon/",
			},
			{
				label: "Business in Cyprus (gov.cy): psychologist, Registration of Psychologists Law 68(I)/1995",
				url: "https://www.businessincyprus.gov.cy/business-sectors/psychologist/",
			},
			{
				label: "Cyprus Medical Council: members register",
				url: "https://www.gov.cy/moh-cmc/en/documents/members-register/",
			},
			{
				label: "GeSY: access to allied health professionals",
				url: "https://www.gesy.org.cy/en-us/hionurses-midwives-alliedhealthprofessionalsaccess",
			},
			{
				label: "GeSY: access to outpatient specialists",
				url: "https://www.gesy.org.cy/en-us/hiospecialistsaccess",
			},
			{
				label: "State Health Services Organisation: mental health services",
				url: "https://shso.org.cy/en/hospital/iperisies-psixikis-igeias/",
			},
			{
				label: "Pancyprian Association for Psychotherapists: members",
				url: "https://www.papsychotherapy.com/team-1",
			},
			{
				label: "Cyprus Samaritans",
				url: "https://cyprussamaritans.org/",
			},
			{
				label: "SPAVO: emotional support line 116 123",
				url: "https://domviolence.org.cy/en/grammi-synaisthimatikis-stirixis-116123/",
			},
			{
				label: "SPAVO: 1440 helpline",
				url: "https://domviolence.org.cy/en/1440-2/",
			},
		],
		category: "healthcare",
		title: "English-Speaking Therapists in Cyprus: How to Find and Check One",
		description:
			"Where to find an English-speaking psychologist or therapist in Cyprus, how to check they are registered, what GeSY covers, public mental health services and who to call in a crisis.",
		sections: [
			{
				heading: "Short Answer",
				body: "The quickest route is the Cyprus Psychological Association's list of member psychologists. You can filter it by district, by language and by whether the psychologist works with GeSY. Before you book, look the name up on the Cyprus Psychologists Registration Board register: in Cyprus only registered people may call themselves a psychologist (Law 68(I)/1995).\n\nUnder GeSY you can see a clinical psychologist only with a referral from your personal doctor or a specialist. If you need medication, you need a psychiatrist, who is a medical doctor.\n\nIf you or someone else is in danger now, call 112. Every source below was checked on 11 December 2026.",
			},
			{
				heading: "Where to Find an English-Speaking Therapist",
				body: "Cyprus Psychological Association list: about 100 member psychologists, with filters for district, language, services, age group and GeSY. It covers only the association's members, not every registered psychologist in Cyprus.\n\nPancyprian Association for Psychotherapists: lists its member psychotherapists, including accredited ones, on its website.\n\nOur own list of checked practitioners: [mental health services](/sections/mental-health-services/).\n\nMany therapists in Cyprus also work online by video call, which widens the choice if you live outside Nicosia or Limassol. When you first get in touch, ask whether sessions can be in English and whether they are in person, online or both.",
			},
			{
				heading: "How to Check a Therapist Is Registered",
				body: "Psychologists: the Cyprus Psychologists Registration Board publishes the register of registered psychologists on its website, with each person's degrees and specialty (clinical, counselling, school and educational, forensic, or work psychology). Search the page for the name. Using the title psychologist without registration is against the law.\n\nPsychiatrists: they are doctors, so they appear in the Cyprus Medical Council's members register, which shows each doctor's specialty and the town where they work.\n\nPsychotherapists and counsellors: we found no official source saying these titles are protected in Cyprus. Ask about their training, how many years they have practised and which professional association they belong to, then check that association's member list.",
			},
			{
				heading: "Therapy Under GeSY",
				body: "Clinical psychologists: GeSY covers visits to a clinical psychologist of your choice, but only with a referral from your personal doctor or an outpatient specialist. You cannot book one directly through GeSY. There is a co-payment per visit and a maximum number of covered visits per year, so ask your personal doctor how many sessions the referral gives you.\n\nPsychiatrists: psychiatry is a GeSY specialty. A visit costs a 6 euro co-payment with a referral, or 25 euro if you go directly without one. A referral is valid for two visits within six months.\n\nTo find GeSY providers near you, use the GeSY provider search on gesy.org.cy. If you have not registered yet, start with our [GeSY registration guide](/guides/gesy-registration-guide/).",
			},
			{
				heading: "Public Mental Health Services",
				body: "The State Health Services Organisation (SHSO) runs the public mental health services: outpatient clinics and community mental health centres in each district, with teams of psychiatrists, psychologists, occupational therapists and mental health nurses, plus specialist services for adolescents, eating disorders and addiction.\n\nThe Nicosia community centres take calls on 22402162 and 22871929, and the Limassol community centre on 25305092. Larnaca, Paphos and Famagusta have their own outpatient clinics; contact details are on the SHSO website.",
			},
			{
				heading: "If You Need Help Now",
				body: "Emergency: call 112 (199 also works) or go to the nearest hospital emergency department.\n\nCyprus Samaritans: 8000 7773, every day from 16:00 to midnight, for anyone 18 or over who needs to talk.\n\nSPAVO emotional support line: 116 123, Monday to Friday, 8:30 to 16:00, for loneliness or a psychological crisis.\n\nSPAVO 1440: free, 24 hours a day, for domestic, partner and gender-based violence.\n\nWe found no general emotional support line in Cyprus that answers 24 hours a day, so at night outside the Samaritans' hours, call 112.",
			},
			{
				heading: "What It Costs",
				body: "Private fees are set by each therapist, and we found no official or reliable price list, so ask for the fee and the cancellation terms before the first session. Through GeSY you pay only the co-payment per visit. If you have private health insurance, check your policy for mental health cover, as many plans limit it.\n\nMore on the health system: [healthcare in Cyprus](/guides/healthcare-in-cyprus/).",
			},
		],
		faqs: [
			{
				q: "How do I find an English-speaking therapist in Cyprus?",
				a: "Use the Cyprus Psychological Association's list of member psychologists and filter by language and district. Then check the name on the Cyprus Psychologists Registration Board register before you book.",
			},
			{
				q: "Does GeSY cover therapy?",
				a: "Yes, for clinical psychologists, but only with a referral from your personal doctor or an outpatient specialist. There is a co-payment per visit and a yearly maximum number of visits. Psychiatrist visits cost 6 euro with a referral or 25 euro without one.",
			},
			{
				q: "How do I check if a psychologist in Cyprus is registered?",
				a: "Search for their name on the register of registered psychologists published by the Cyprus Psychologists Registration Board (seps.org.cy). Only registered people may use the title psychologist, under Law 68(I)/1995.",
			},
			{
				q: "Is there a 24-hour mental health helpline in Cyprus?",
				a: "We found none for general emotional support. The Cyprus Samaritans answer 8000 7773 every day from 16:00 to midnight, and SPAVO's 116 123 line answers on weekdays from 8:30 to 16:00. In an emergency, call 112 at any time.",
			},
		],
	},
	{
		slug: "cyprus-whatsapp-telegram-groups",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Telegram: Українці на Кіпрі (@uacyprus)",
				url: "https://t.me/uacyprus",
			},
			{
				label: "Telegram: КИПР ЧАТ (@cyprus_chat)",
				url: "https://t.me/cyprus_chat",
			},
			{
				label: "Telegram: Кипр экспаты (@cyprus_expats)",
				url: "https://t.me/cyprus_expats",
			},
			{
				label: "Telegram: Лимасол | Limassol chat (@limassol_chat)",
				url: "https://t.me/limassol_chat",
			},
			{
				label: "Telegram: Пафос chat (@pafos_chat)",
				url: "https://t.me/pafos_chat",
			},
			{
				label: "Telegram: Ларнака chat (@larnaka_chat)",
				url: "https://t.me/larnaka_chat",
			},
			{
				label: "Telegram: Никосия chat (@nikosia_chat)",
				url: "https://t.me/nikosia_chat",
			},
			{
				label: "Telegram: Real Estate Cyprus (@arenda_limassol)",
				url: "https://t.me/arenda_limassol",
			},
			{
				label: "Telegram: Вакансии & Услуги & Кипр (@cyprusvacancies)",
				url: "https://t.me/cyprusvacancies",
			},
			{
				label: "Telegram: CY IT HR Vacancy (@cyithr)",
				url: "https://t.me/s/cyithr",
			},
			{
				label: "Telegram: Cyprus_iT (@cyprusit)",
				url: "https://t.me/s/cyprusit",
			},
			{
				label: "Telegram: Obiimy cultural center (@obiimy_cyprus)",
				url: "https://t.me/s/obiimy_cyprus",
			},
			{
				label: "GDG Cyprus (WhatsApp group link on its site)",
				url: "https://gdgcyprus.dev",
			},
			{
				label: "Sigmalive: police urge caution with online accommodation bookings (12 August 2026)",
				url: "https://en.sigmalive.com/?p=77598",
			},
			{
				label: "Politis: warning over property market scams (1 December 2025)",
				url: "https://en.politis.com.cy/economy/economy-business-finance/971730/warning-over-property-market-scams",
			},
		],
		category: "lifestyle",
		title: "Cyprus WhatsApp and Telegram Expat Groups: Which Ones Are Real",
		description:
			"The biggest Telegram groups for expats in Cyprus with checked member counts, groups by city, housing and job channels, how to find WhatsApp groups and how to avoid rental scams.",
		sections: [
			{
				heading: "Short Answer",
				body: "Most Cyprus expat groups on Telegram are in Russian or Ukrainian. The two biggest we found are Українці на Кіпрі (Ukrainians in Cyprus, about 24,800 members) and КИПР ЧАТ (Cyprus Chat, about 18,600 members). English speakers mostly use Facebook groups instead, which are listed in our expat community directory: /sections/expat-communities/\n\nWhatsApp groups in Cyprus are private and invite-only, with no public directory. You usually get added through a club, school, church, coworking space or employer.\n\nEvery group below was checked on its Telegram page on 11 December 2026, with the member count shown there. Counts change daily.",
			},
			{
				heading: "Island-Wide Telegram Groups",
				body: "Українці на Кіпрі (@uacyprus): the main Ukrainian community chat, about 24,800 members.\n\nКИПР ЧАТ (@cyprus_chat): a general Russian-language chat for people living in Cyprus, about 18,600 members.\n\nКипр экспаты (@cyprus_expats): a smaller Russian-language group for questions from people who live here, about 1,200 members. Tourist questions and adverts are not allowed.\n\nTo join, search the handle in Telegram or open t.me/ followed by the handle, for example t.me/uacyprus.",
			},
			{
				heading: "Telegram Groups by City",
				body: "Limassol: Лимасол | Limassol (@limassol_chat), chat, listings and events, about 400 members.\n\nPaphos: @pafos_chat, about 3,400 members. Larnaca: @larnaka_chat, about 3,100 members. Nicosia: @nikosia_chat, about 2,500 members. These three are general Russian-language chats run by the same chat network.\n\nFor Larnaca in English, see [expats in Larnaca](/guides/expats-in-larnaca/).",
			},
			{
				heading: "Housing, Jobs and IT Channels",
				body: "Rentals and sales: Real Estate Cyprus (@arenda_limassol), about 13,100 members, posts in Russian and English, mostly Limassol.\n\nJobs and services: Вакансии & Услуги & Кипр (@cyprusvacancies), about 540 members.\n\nIT jobs: CY IT HR Vacancy (@cyithr), about 21,900 subscribers, office and remote roles, mostly Limassol. IT community news: Cyprus_iT (@cyprusit), about 17,700 subscribers, in Russian.\n\nEvents for Ukrainians in Larnaca: Obiimy (@obiimy_cyprus), the channel of a Ukrainian cultural centre.",
			},
			{
				heading: "WhatsApp Groups",
				body: "There is no public list of Cyprus WhatsApp groups, and the invite links shared on link-collection websites are often dead, spam or adverts. The safer way in is through an organisation you already know: ask your child's school, your church, your coworking space, your sports club or your employer whether they run a group.\n\nSome groups publish their invite on their own website. For example, GDG Cyprus, the Google Developer Group for people working in tech, has a Join Our WhatsApp Group button on gdgcyprus.dev.\n\nClubs that welcome newcomers in person are in our expat community directory: /sections/expat-communities/",
			},
			{
				heading: "Stay Safe in Rental Groups",
				body: "Housing groups attract fake landlords. Cyprus Police have urged people to take particular caution with accommodation bookings made online and not to pay through links sent by message or email. The Council of Registration of Estate Agents has warned about fraudsters who advertised other people's homes for rent, took deposits and disappeared.\n\nBefore you pay anything, view the property in person or by live video, check who owns it, and pay a deposit only against a signed contract. More on finding a home: [long-term rentals](/sections/long-term-rentals/) and [moving from a short-term to a long-term rental](/guides/rental-transition-guide/).",
			},
		],
		faqs: [
			{
				q: "Are there English-speaking Telegram groups for expats in Cyprus?",
				a: "We found no large English-language general group. Cyprus Telegram groups are mostly Russian or Ukrainian. English speakers mainly use Facebook groups such as Expats in Cyprus and city groups for Limassol, Paphos and Larnaca.",
			},
			{
				q: "What is the biggest Telegram group in Cyprus?",
				a: "Of the expat groups we checked, Українці на Кіпрі (@uacyprus) is the biggest, with about 24,800 members on 11 December 2026, followed by КИПР ЧАТ (@cyprus_chat) with about 18,600.",
			},
			{
				q: "How do I find WhatsApp groups in Cyprus?",
				a: "WhatsApp groups are private, so there is no directory. Ask a school, church, club, coworking space or employer you are part of. Avoid invite links from link-collection websites.",
			},
			{
				q: "Are rental posts in Telegram groups safe?",
				a: "Some are scams. Never pay a deposit before you have seen the property, checked who owns it and signed a contract.",
			},
		],
	},
	{
		slug: "best-internet-providers-cyprus",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Cyta: Internet Home with telephony (fibre plans, prices, connection fee)",
				url: "https://www.cyta.com.cy/internet-home-with-telephony/en",
			},
			{
				label: "Cyta: fibre availability checker",
				url: "https://www.cyta.com.cy/check-fiber-availability",
			},
			{
				label: "Cyta: contact phones and support hours",
				url: "https://www.cyta.com.cy/contactphones/en",
			},
			{
				label: "Cyprus Mail: fibre broadband reaches 282 rural communities (26 November 2026)",
				url: "https://cyprus-mail.com/2026/11/26/fibre-broadband-reaches-282-rural-communities-across-cyprus",
			},
			{
				label: "Epic: Epic Fiber plans and prices",
				url: "https://www.epic.com.cy/en/page/EfoTinQQu/epic-fiber",
			},
			{
				label: "Epic: company page (owner and history)",
				url: "https://www.epic.com.cy/en/page/BJNrroGA/epic-ltd",
			},
			{
				label: "Cablenet: home internet plans",
				url: "https://cablenet.com.cy/en/internet/",
			},
			{
				label: "Cablenet: coverage checker",
				url: "https://cablenet.com.cy/en/coverage/",
			},
			{
				label: "Light Reading: Cablenet upgrades its DOCSIS network (12 October 2026)",
				url: "https://lightreading.com/cable-technology/cablenet-taps-harmonic-s-cos-platform-to-beef-up-broadband-speeds",
			},
			{
				label: "Primetel: Home Fiber plans and prices",
				url: "https://primetel.com.cy/home-fiber",
			},
			{
				label: "Primetel: contact and support hours",
				url: "https://primetel.com.cy/contact",
			},
			{
				label: "Speedchecker: Cyprus fixed broadband, April 2025",
				url: "https://observatory.medux.com/?p=4986",
			},
			{
				label: "EU Electronic Communications Code, Article 105 (contract length)",
				url: "https://www.legislation.gov.uk/eudr/2018/1972/article/105/adopted/data.htm",
			},
			{
				label: "EU dispute resolution bodies: OCECPR (Cyprus telecoms complaints)",
				url: "https://consumer-redress.ec.europa.eu/dispute-resolution-bodies/cyprus-grafeio-epitropoy-rythmiseos-ilektronikon-epikoinonion-kai-tahydromeion-geriet_en",
			},
		],
		category: "lifestyle",
		title: "Best Internet Providers in Cyprus 2026: Cyta vs Epic vs Cablenet vs Primetel",
		description:
			"Cyta, Epic, Cablenet and Primetel compared with prices checked on their own sites in December 2026: fibre and cable speeds, contracts, installation fees, support numbers and how to check which one reaches your address.",
		sections: [
			{
				heading: "Short Answer",
				body: "Four companies sell home internet in Cyprus: Cyta, Epic, Cablenet and Primetel. All four have an English website and sell speeds from 200 Mbps up to 1 Gbps. Prices depend on your address, whether you also take mobile or TV from the same company, and the contract length.\n\nAmong the lowest advertised prices in December 2026 were Cablenet's Super 300M (€22 a month on 12 months) and GigaMax 1000M (6 months free, then €30 a month on 24 months), and Epic's 200 Mbps fibre (€19.99 a month in the first year, for Epic mobile customers). Cyta is the dearest on paper, from €39.60 a month with telephony, VAT included. Independent speed tests put Cablenet and Epic ahead of Cyta and Primetel.\n\nThe deciding question is not price but which networks actually reach your door. Check your address on every provider's own checker before you compare plans. Our [ISP comparison tool](/tools/isp-comparison/) lists the four side by side.",
			},
			{
				heading: "The Four Providers Compared",
				body: "Cyta: the state-owned incumbent. Fibre plans are 200/60, 500/120, 1000/250 and 2000/500 Mbps (download/upload). With telephony they cost €39.60, €50.60, €61.60 and €94.60 a month, VAT included. The connection fee is €69 for the first three tiers and a free Wi-Fi router is included. Cyta also sells TV (Cytavision) and mobile.\n\nEpic: formerly MTN Cyprus, renamed Epic in 2019 and owned by Monaco Telecom. Fibre plans are 200/60, 500/120 and 1000/250 Mbps, plus a 5 Gbps plan. Prices on its fibre page start at €19.99 a month for 200 Mbps in the first year if you also have Epic mobile, and €39.99 if you do not. It also sells older copper plans from 10 to 100 Mbps. Installation was listed at an offer price of €36.\n\nCablenet: GigaMax 1000M gives up to 1000 Mbps down and 50 Mbps up, at €0 for 6 months then €30 a month on a 24-month contract. Super 300M gives up to 300/30 Mbps for €22 a month on 12 months. Standard installation is €150 but was waived on home internet, with a one-off €30 activation fee on the first bill.\n\nPrimetel: Home Fiber at 200/60, 500/120 and 1000/250 Mbps. List prices are €26.99, €29.99 and €34.99 a month, and Primetel says its fibre reaches more than 250,000 homes. Ordered online there is no installation or registration fee. It ran a 50% off Black Friday offer for 12 months, which will have ended.\n\nPrices above are those shown on each company's website on 11 December 2026. Promotions change monthly, and Epic says its fees can rise each 1 February with inflation.",
			},
			{
				heading: "Fibre or Cable?",
				body: "Cyta, Epic and Primetel sell fibre to the home, with upload speeds of 60 to 250 Mbps on their 200 Mbps to 1 Gbps plans. That matters for video calls and cloud backups. Cablenet's network is cable-based (DOCSIS). In October 2026 Cablenet announced an upgrade of that network towards multi-gigabit speeds. Its plans have much lower upload speeds than fibre (50 Mbps on the 1000M plan against 250 Mbps on the others' 1 Gbps plans).\n\nCablenet also sells some plans over a partner's network instead of its own. Its Super 300M plan is capped at 200 Mbps download when it runs on a partner's network, so ask which type applies to your address.\n\nCyprus Mail reported in November 2026 that fibre now reaches all 282 organised rural communities, but a village being connected does not mean every street is.",
			},
			{
				heading: "What Do Speed Tests Say?",
				body: "In an independent test by Speedchecker (about 40,000 measurements, 20 January to 10 April 2025), average download speeds were: Cablenet 105.9 Mbps, Epic 98.9 Mbps, Cyta 76.5 Mbps and Primetel 41.6 Mbps.\n\nTreat this as a guide, not a promise. These are averages across all plans, so a provider with many cheap slow plans scores lower, and the data is from early 2025. Your speed depends on the plan, the building and your Wi-Fi.",
			},
			{
				heading: "Check Your Address First",
				body: "Every provider has an address checker and coverage differs street by street: Cyta (cyta.com.cy/check-fiber-availability), Epic (the availability form on its Epic Fiber page), Cablenet (cablenet.com.cy/en/coverage/) and Primetel (order.primetel.com.cy/fixed/en). None of them publishes a list of cities, so we do not list coverage by city. Check both the street and your building.\n\nIf you rent, tell your landlord or building manager before you order. For apartment blocks Cyta asks you to inform the building's administrator,.",
			},
			{
				heading: "How to Order and What You Need",
				body: "Bring your ID card or passport and a proof of address, such as a tenancy agreement or a recent utility bill. Epic also asks for last month's invoice if you are moving from another provider. Without proof of permanent residence, Epic's 5 Gbps offer asks for a refundable €160 guarantee.\n\nAllow time. Cyta says fibre activation takes about two months from application, and the technician visit about an hour. Cablenet offers a free 4G modem as a stopgap until installation. Primetel says its technician visit takes 30 to 45 minutes.\n\nIf you are also setting up electricity and water, see [setting up utilities in Cyprus](/guides/utilities-setup-guide/).",
			},
			{
				heading: "Contracts, Switching and Complaints",
				body: "EU rules cap the initial commitment in a consumer contract at 24 months. Cablenet's GigaMax is on 24 months and its 12-month plans can be cancelled with 30 days' notice for no cost or a €25 admin fee. Epic's 5 Gbps offer needs a 24-month contract. We could not confirm the contract length of Cyta's or Primetel's standard plans from their websites, so ask before you sign.\n\nSupport numbers from Cyprus: Cyta 132 (technical support 24/7), Epic 136 (telesales 159), Cablenet 130 and Primetel 133 (technical support daily 08:00 to 22:00). Primetel also answers on WhatsApp.\n\nIf a provider does not fix a problem, complain to it in writing first. You can then take it to the Office of the Commissioner of Electronic Communications and Postal Regulation (OCECPR), whose dispute body is free, binding on the provider and accepts complaints in Greek or English. Phone +357 22 693000.",
			},
			{
				heading: "Which One Should You Pick?",
				body: "Most people in a city: compare Cyta, Epic and Primetel fibre quotes, because fibre gives better upload speeds. If your address is only on cable, Cablenet's 1000M plan is the cheapest way to get gigabit download.\n\nIf you also need a mobile plan or TV, ask for the bundle price: Epic sells a fibre, mobile and TV bundle called Epic One from €39.99 a month, Cablenet sells 5G mobile from €15 a month and TV from €5, and Primetel gives a discount to its mobile customers. See our [best mobile providers and SIM plans guide](/guides/best-mobile-providers-cyprus/) for the mobile side.\n\nOutside the main cities, check all four addresses, because coverage is the deciding factor. Open the [ISP comparison tool](/tools/isp-comparison/) to see the four side by side.",
			},
		],
		faqs: [
			{
				q: "Which is the cheapest internet provider in Cyprus?",
				a: "On advertised prices in December 2026, Epic's 200 Mbps fibre started at €19.99 a month for its mobile customers (€39.99 without), Cablenet's Super 300M was €22 and its GigaMax 1000M €30 after 6 free months, and Primetel's 200 Mbps was €26.99 list price. Cyta's plans start at €39.60 with telephony. Prices change every month.",
			},
			{
				q: "Which internet provider is fastest in Cyprus?",
				a: "In a Speedchecker test from January to April 2025, Cablenet had the highest average download speed (105.9 Mbps), then Epic (98.9), Cyta (76.5) and Primetel (41.6). These are averages across all plans, not the top speed you will get.",
			},
			{
				q: "Is Epic the same company as MTN?",
				a: "Epic is the former MTN Cyprus, renamed Epic in 2019. Monaco Telecom bought it in 2018. It is a separate company from Cyta.",
			},
			{
				q: "Is Cablenet fibre or cable?",
				a: "Cable-based (DOCSIS), and Cablenet announced an upgrade of that network in October 2026. Its upload speeds (50 Mbps on the 1000M plan) are much lower than fibre. Check your address, because Cablenet also sells plans over a partner's network.",
			},
			{
				q: "How long does it take to get internet installed in Cyprus?",
				a: "Cyta says fibre activation takes about two months from application. Cablenet gives a free 4G modem until its installer comes, and Primetel says its technician visit takes 30 to 45 minutes. Ask for an installation date before you sign.",
			},
			{
				q: "How do I complain about my internet provider in Cyprus?",
				a: "Complain to the provider in writing first. If that fails, take it to the OCECPR dispute body, which is free, binding and accepts complaints in Greek or English (+357 22 693000).",
			},
		],
	},
	{
		slug: "dental-insurance-cyprus",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Politis: Oral health in Cyprus remains out of reach for many (13 June 2026)",
				url: "https://en.politis.com.cy/news/health/1012206/oral-health-in-cyprus-remains-out-of-reach-for-many",
			},
			{
				label: "Cyprus Profile: additional health services including dental care now under GESY (1 December 2020)",
				url: "https://cyprusprofile.com/articles/additional-health-services-including-dental-care-now-under-gesy",
			},
			{
				label: "HIO (GeSY): dentists' services",
				url: "https://www.gesy.org.cy/en-us/hiodentistsservices",
			},
			{
				label: "Universal Life: MultiCare International Health Plan, table of benefits (PDF, January 2026)",
				url: "https://www.universallife.com.cy/storage/library/6968b83fcb967.pdf",
			},
			{
				label: "Universal Life: MultiCare Elite",
				url: "https://www.universallife.com.cy/en/products/multicare-elite",
			},
			{
				label: "Cosmos Insurance: Cyprus Choice, table of benefits (PDF, hosted by Abbeygate, March 2026)",
				url: "https://www.abbeygate.cy/files/policies/Health_Insurance/Cosmos_Medical_Table.pdf",
			},
			{
				label: "Bupa Global: plan comparison for Cyprus",
				url: "https://www.bupaglobal.com/en/private-health-insurance/cy/product-comparison",
			},
			{
				label: "Eurolife: Medica Newcomer, insurance product information document (PDF)",
				url: "https://eurolife.com.cy/contentassets/c718b6248e1b4bbda509629d0a7155c0/en_ipid_-medica-newcomer.pdf",
			},
			{
				label: "Business in Cyprus: dentists and the Cyprus Dental Council",
				url: "https://www.businessincyprus.gov.cy/business-sectors/dentist-specialised-dentist/",
			},
		],
		category: "healthcare",
		title: "Dental Insurance in Cyprus 2026: What GeSY and Private Plans Cover",
		description:
			"Does GeSY pay for dentists in Cyprus? What the dental cover in Universal Life, Cosmos and Bupa plans actually includes, the waiting periods, the limits and what some plans exclude.",
		sections: [
			{
				heading: "Short Answer",
				body: "Dental care in Cyprus is still mostly paid for by the patient. Politis reported in June 2026 that public dental coverage stays below 15 per cent and that, even under GeSY, dental care remains largely a private expense. GeSY's dental benefit is small: a yearly check-up and cleaning.\n\nPrivate insurance helps only a little. In the plans below, dental cover is an extra inside a health policy, not a separate dental insurance, and the yearly limits are small: from €500 to about €2,000 for the main benefits. Some plans have no dental cover at all, and the first dental claim can be 6 to 12 months away. Read the table of benefits before you buy, and get written quotes from clinics for any big work.",
			},
			{
				heading: "What GeSY Covers",
				body: "The GeSY dental benefit is a yearly check-up and teeth cleaning. Politis says 32.7 per cent of beneficiaries used the annual dental service in 2024 and 34.1 per cent in 2025. Cyprus Profile reported in 2020 that children get a free check and cleaning once a year, and that a referral from a personal or specialist doctor is needed for the newer services. We could not open the official HIO dentists' page (gesy.org.cy) when we wrote this, so check it for the current list, and ask your personal doctor or the GeSY contact centre on 17000.\n\nWe did not find any announced date for wider GeSY dental cover, so plan to pay for fillings, root canals, crowns and implants yourself. For indicative clinic prices, see the guide on dentist costs in Cyprus.",
			},
			{
				heading: "Plans With Dental Cover: Universal Life, Cosmos and Bupa",
				body: "Universal Life, MultiCare International Health Plan (table of benefits, January 2026). Dental is built into the higher tiers: Elite includes teeth cleaning, €500 of routine dental care, 80% of major restorative work up to €2,000 and accidental damage to teeth. Premiere has teeth cleaning up to €50, routine dental care of €500 only as an optional extra at an extra charge, 70% of major restorative work up to €300, and accidental damage. Value Plus covers accidental damage to teeth only. SmartStart and StudentCare have no dental cover. The table shows no waiting periods or prices.\n\nCosmos Insurance, Cyprus Choice (table of benefits, March 2026). Dental is an optional module. Routine dental is €550 a year, with a 6-month waiting period and 20% co-insurance. It covers check-ups every six months (oral check, hygienist and x-ray), fillings, basic extractions other than wisdom teeth, and root canal. Restorative dental is €1,000 on the higher option only, with a 12-month waiting period and 20% co-insurance. It covers bridges and crowns, dentures, wisdom-tooth removal and implants where medically necessary rather than cosmetic. The €50 yearly deductible does not apply to the dental module. Accidental dental treatment is covered at €150 to €1,000 depending on the plan, and you must contact Cosmos within 48 hours and be treated within 7 days.\n\nBupa Global (plan comparison page). Optical and dental cover is part of the Premier and Elite plans, not Major Medical or Select. Routine treatment (fillings, root canal, extraction) is covered after 6 months, and major restorative work such as bridges, crowns, implants and dentures is also listed. The page gives no dental limit, co-payment or price, so ask Bupa for the policy schedule.",
			},
			{
				heading: "Plans That Exclude Dental",
				body: "Not every health plan covers dental. Eurolife's Medica Newcomer plan, aimed at people new to Cyprus, lists dental treatment as not covered unless it follows an accident covered under its in-patient benefits. We did not check Eurolife's other plans, or the products of other insurers whose websites do not publish dental terms. If you already hold a health policy, look for the words dental, routine dental, restorative and accidental in the table of benefits, not only in the marketing page.",
			},
			{
				heading: "Is It Worth It?",
				body: "Compare the limit with the work you expect. A €500 routine limit with 20% co-insurance and a 6-month wait covers check-ups, cleaning and a few fillings. It will not pay for a crown or an implant, and the restorative benefits that do exist have 12-month waits, limits of €1,000 to €2,000 and, in one case, a cap of €300. Take the plan for dental alone only if the rest of the policy is also what you want. If you need major work soon, a waiting period means insurance will not help, so get itemised quotes from two or three clinics instead.\n\nPre-existing problems are the other catch. We could not see how each insurer treats dental work already needed when you join, so ask in writing before you buy.",
			},
			{
				heading: "Check Your Dentist",
				body: "Dentists in Cyprus are registered with the Cyprus Dental Council (www.dental.org.cy, tel +357 22819819). Ask the clinic for its registration, and ask for a written, itemised quote before treatment. Ask your insurer in advance whether it needs a treatment plan before it will pay, and keep the receipts and X-rays for the claim.",
			},
		],
		faqs: [
			{
				q: "Does GeSY cover dental treatment in Cyprus?",
				a: "Only a little. The GeSY dental benefit is a yearly check-up and cleaning, and Politis reported in June 2026 that public dental coverage stays below 15 per cent. Fillings, crowns, implants and most other treatment are paid privately. Check gesy.org.cy or call 17000 for the current list.",
			},
			{
				q: "Can I buy dental insurance on its own in Cyprus?",
				a: "We did not find a standalone dental insurance in the plans we checked. Dental is an optional module or part of a higher tier of a health plan, as in Cosmos Cyprus Choice, Universal Life MultiCare and Bupa Global.",
			},
			{
				q: "How much does dental insurance pay in Cyprus?",
				a: "In the plans we read: Cosmos pays €550 a year for routine dental and €1,000 for restorative on its higher option, both with 20% co-insurance. Universal Life Elite pays €500 for routine dental and 80% of major work up to €2,000. Premiere pays 70% of major work up to €300. These are plan limits, not what a clinic charges.",
			},
			{
				q: "Is there a waiting period for dental cover?",
				a: "Cosmos has a 6-month wait for routine dental and 12 months for restorative dental. Bupa Global lists routine treatment as covered after 6 months. Universal Life's table does not show waiting periods, so ask the insurer.",
			},
			{
				q: "Does health insurance in Cyprus cover accidents to teeth?",
				a: "Often yes, in a limited way. Universal Life's Elite, Premiere and Value Plus tiers cover accidental damage to teeth, and Cosmos pays €150 to €1,000 depending on the plan if you tell it within 48 hours and are treated within 7 days. Eurolife's Medica Newcomer covers dental treatment only if it follows an accident covered by its in-patient benefits.",
			},
			{
				q: "How do I check that a dentist in Cyprus is registered?",
				a: "Contact the Cyprus Dental Council (www.dental.org.cy, tel +357 22819819), which keeps the register of dentists. We did not find a public online search on the page we checked, so ask the Council or the clinic.",
			},
		],
	},
	{
		slug: "best-mobile-providers-cyprus",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Cyta: FREEDOM pay monthly plans (prices, speeds, contract)",
				url: "https://www.cyta.com.cy/az/freedom-plans?language=en",
			},
			{
				label: "Cyta: information on FREEDOM pay monthly plans (terms, PDF)",
				url: "https://www.cyta.com.cy/mp/informational/docs/freedom_terms_en.pdf",
			},
			{
				label: "Cyta: soeasy prepaid (top-ups and combos)",
				url: "https://www.cyta.com.cy/soeasy/en",
			},
			{
				label: "Cyta: soeasy identification (registering a prepaid number)",
				url: "https://www.cyta.com.cy/soeasy-identification/en",
			},
			{
				label: "Epic: mobile plans and contract terms",
				url: "https://www.epic.com.cy/en/page/H1Q5Ad3p/mobile-plans",
			},
			{
				label: "Epic: Unlimited Plan (no contract, number transfer)",
				url: "https://www.epic.com.cy/en/page/a~kp9kzNk/unlimited-plan",
			},
			{
				label: "Epic: Pay As You Go (packs and top-ups)",
				url: "https://www.epic.com.cy/en/page/BJyb176xx/pay-as-you-go",
			},
			{
				label: "Epic: Pay As You Go registration (accepted ID documents)",
				url: "https://www.epic.com.cy/en/page/Q8imUcTKe/payasyougo-registration",
			},
			{
				label: "Cablenet: 5G mobile plans and terms",
				url: "https://cablenet.com.cy/en/mobile/",
			},
			{
				label: "Primetel: GIGA Unlimited and International Traveller plans",
				url: "https://primetel.com.cy/giga-unlimited",
			},
			{
				label: "Primetel: GIGA Unlimited and International Traveller terms",
				url: "https://primetel.com.cy/giga-unlimited-and-international-traveller-mobile-plans-terms-conditions",
			},
			{
				label: "Primetel: Black Friday 2026 mobile offer terms (10 November to 6 December)",
				url: "https://primetel.com.cy/black-friday-2026-mobile-offer-terms-and-conditions",
			},
			{
				label: "Primetel: Pay As You Go top-ups and eSIM pack",
				url: "https://primetel.com.cy/payasyougo",
			},
			{
				label: "Primetel: eSIM",
				url: "https://primetel.com.cy/esim",
			},
		],
		category: "lifestyle",
		title: "Best Mobile Providers and SIM Plans in Cyprus 2026: Cyta, Epic, Cablenet, Primetel",
		description:
			"Cyta, Epic, Cablenet and Primetel mobile plans and prepaid SIMs compared with prices, contracts and fees read on their own sites in December 2026, plus what ID you need.",
		sections: [
			{
				heading: "Short Answer",
				body: "Four companies sell mobile plans in Cyprus: Cyta, Epic, Cablenet and Primetel. All four sell 5G plans with unlimited minutes, SMS and data. Cyta, Epic and Primetel also sell prepaid SIMs; the Cablenet pages we read list only monthly plans.\n\nOn advertised prices in December 2026, the cheapest unlimited plans were Epic's Unlimited Plan (€14.99 a month, no contract, but speed capped at 10 Mbps and only for people who move their number from another provider), Primetel's GIGA Unlimited 5G (€14.99, and its discounted offers need 24 months) and Cablenet's 5G Unlimited (€15, 12 months). Cyta's FREEDOM starts at €22.40 a month in an online offer, with a 10 Mbps cap on the cheapest tier.\n\nThe small print matters more than the headline: speed caps, contract length, connection fees and whether the price jumps after a promotion. Prices below are those on each company's website on 11 December 2026 and change often. Compare the fixed-line side in our [best internet providers guide](/guides/best-internet-providers-cyprus/) and the [ISP comparison tool](/tools/isp-comparison/).",
			},
			{
				heading: "Monthly Plans Compared",
				body: "Cablenet: 5G Unlimited is €15 a month including VAT, with unlimited 5G data, minutes and SMS, no speed throttling and a 12-month contract that you can end with 30 days' notice. International calls are not included; an EU Bundle 200 costs €5 a month. 5G Max is €25 a month and adds 500 minutes a month to European destinations, up to 65 GB of EU roaming data, a 10% discount on devices bought in Cablenet shops and a free 12-month Bolt+ subscription. Until 28 February 2027 it was offered with the first 6 months at €0 on a 24-month contract.\n\nPrimetel: GIGA Unlimited 5G is €14.99 a month, GIGA Unlimited 5G Max €18.99 (adds 200 minutes to 47 countries) and International Traveller 5G €22.99 (500 minutes to 47 countries and 3 GB a month in 30 non-EU countries). A 50% discount for the first 6 months ran from 10 November to 6 December 2026 and has ended, although the plan page still showed it. All prices include VAT. A €9 connection fee applies to new subscribers.\n\nEpic: 5G Max Value (5 GB), 5G Unlimited Max and 5G Unlimited Max Plus have list prices of €19.99, €39.99 and €49.99 a month, and its page shows offers of €11.99, €19.99 and €24.99 for people transferring a number online. Its contract terms also show a 24-month discount table at €11.99, €29.99 and €39.99, so the offer depends on how you buy. Epic's page does not say whether these prices include VAT, so ask for the final monthly fee in writing. Epic also has the €14.99 Unlimited Plan described below.\n\nCyta: FREEDOM (unlimited minutes, SMS and data, 10 Mbps) is €22.40 a month in an online offer, FREEDOM plus (30 Mbps) €26.40 and FREEDOM max (maximum available speed) €32.80. The page crosses out €28, €33 and €41 as the usual prices, and the terms list those same amounts for a 24-month commitment. Cyta's new customers pay no connection fee.",
			},
			{
				heading: "Contracts, Fees and Speed Caps",
				body: "Contract length: Cablenet's 5G Unlimited is 12 months. Cyta's SIM-only FREEDOM is a 24-month commitment, or a monthly commitment at a higher price (€31, €36 and €44 in the terms) that is sold only in Cyta shops and partner stores. Plans with a phone are 24 months. Epic's plans on the page are 24-month contracts, and Primetel's discounted plans need a 24-month commitment. Epic's Unlimited Plan has no minimum period.\n\nEnding early: Cablenet charges a €25 administration fee if you leave a 5G Max contract before the end of its 12 or 24 months. Epic charges €27. Cyta's terms list an early termination fee of €25 and add that moving to another provider counts as ending the contract. Primetel refers to an early termination policy and says you repay a proportion of any device subsidy.\n\nOther fees: Epic charges a €14.99 connection fee on the first bill. Epic's monthly fee rises each 1 February by the inflation rate, and for contracts signed after 7 January 2026 its first invoice includes the first and the next month. Primetel requires payment by direct debit.\n\nSpeed and fair use: Cyta's cheapest FREEDOM tier is capped at 10 Mbps and Epic's Unlimited Plan at 10 Mbps. Primetel slows you to 1 Mbps for the rest of the month after 200 GB on GIGA Unlimited 5G, 250 GB on Max and 300 GB on International Traveller. Primetel's plans are for phones only, not tablets or laptops. Cablenet says its plans are unthrottled and have no data cap, subject to a fair usage policy. All four limit the unlimited minutes to personal use.",
			},
			{
				heading: "Prepaid SIMs and eSIMs",
				body: "Prepaid means no monthly contract. Cyta, Epic and Primetel all sell prepaid; the Cablenet pages we read list only monthly plans.\n\nCyta soeasy: Combo 10 is €10 for 50 GB, 500 minutes and 500 SMS plus €2 credit, valid 31 days. Combo 15 is €15 for 100 GB and 1,000 minutes and SMS, and Combo 20 is €20 for 200 GB and 2,000 minutes and SMS. Plain balance top-ups from €5 to €50 stay valid for 365 days.\n\nEpic Pay As You Go: the pack is €2 and includes €1 airtime and 50 MB of data. Top-up cards from €10 to €50 stay valid for 365 days, and €5 for 180 days. The All-in 10 (€10: 500 minutes, 500 SMS, 50 GB, 28 days) and All-in 15 (€15: 1,000 minutes, 1,000 SMS, 100 GB, 28 days) are sold only as electronic top-ups.\n\nPrimetel Pay As You Go: combo top-ups are €10 for 60 GB and 600 minutes and SMS (30 days), €15 for 120 GB (30 days) and €20 for 250 GB and 2,500 minutes and SMS (60 days). An eSIM number with 250 GB of data valid for 30 days and €1 airtime costs €15. All Primetel plans can also be had as an eSIM, which you activate by scanning a QR code.\n\nCyta says its FREEDOM plans work with eSIM too, and Cablenet's mobile page links to an eSIM page. An eSIM needs a phone that supports it.",
			},
			{
				heading: "What You Need to Sign Up",
				body: "Contract plans: Cablenet asks for an ID document and proof of address, such as an electricity or water bill. Epic asks for your ID card or passport and a proof of address. Primetel says it checks creditworthiness before signing a contract, and its Black Friday offer and device subsidies were for residents of the Republic of Cyprus.\n\nPrepaid numbers have to be registered to a named person. Epic says new Pay As You Go customers since 4 December 2025 must register before the number works. It accepts for EU nationals an EU ID or passport, a Certificate of Registration (MEU1) or a Certificate of Permanent Residence (MEU3). Non-EU nationals can use a passport, a residence card, a Certificate of Registration (MEU2) or an MEU3. Cyta's soeasy registration can be done online with a scan of an ID or passport and the SIM's PUK code, or in a Cyta shop. Non-EU citizens without a passport and holders of old laminated ID cards must go to a shop.\n\nKeeping your number: Cablenet says number portability is free. Cyta says transfers from other networks are free. Ask any provider about portability before you cancel your old line.",
			},
			{
				heading: "Calling and Roaming Abroad",
				body: "Cablenet's 5G Unlimited includes unlimited data while roaming in the EU, subject to its fair usage policy, and its 5G Max includes up to 65 GB of EU roaming data. Epic's Unlimited Plan allows 31 GB of free EU roaming data a month. Cyta's FREEDOM plans list Roaming Like at Home. Primetel's terms say roaming is excluded from its GIGA Unlimited plans, while International Traveller 5G includes 3 GB a month in 30 non-EU countries, so check its roaming page before you travel.\n\nCalls to other countries cost extra on most plans. Cablenet's 5G Unlimited and Epic's Unlimited Plan do not include international calls, and Primetel includes 200 minutes (Max) or 500 minutes (International Traveller) to 47 countries. Check the country list before you count on it.",
			},
			{
				heading: "Which One Should You Pick?",
				body: "Staying a year or less: Cablenet's 5G Unlimited has the shortest contract (12 months) among the unlimited plans we read, and Epic's Unlimited Plan has none, if a 10 Mbps cap suits you and you move your number from another provider.\n\nWanting the lowest list price for a 24-month contract: Primetel's GIGA Unlimited 5G at €14.99, or Epic's offers if the final fee is confirmed in writing.\n\nWanting the top speed and a phone on instalments: compare Cyta FREEDOM max and Cablenet 5G Max, which both advertise maximum available 5G speed. Cablenet offers devices on 24 monthly instalments at 0% interest.\n\nJust arrived and not ready for a contract: take a prepaid SIM or eSIM from Cyta, Epic or Primetel, bring your passport or residence document, then switch to a monthly plan once you have proof of address. If you also need home internet, ask for the bundle price from the same company and see the [ISP comparison tool](/tools/isp-comparison/).",
			},
		],
		faqs: [
			{
				q: "Which is the cheapest mobile plan in Cyprus?",
				a: "On advertised prices in December 2026, Epic's Unlimited Plan and Primetel's GIGA Unlimited 5G were €14.99 a month and Cablenet's 5G Unlimited €15. Epic's Unlimited Plan is capped at 10 Mbps and needs a number transfer, and Primetel's price needs a 24-month commitment. Cyta's cheapest FREEDOM was €22.40 in an online offer. Prices change often.",
			},
			{
				q: "Can I get a prepaid SIM in Cyprus as a foreigner?",
				a: "Yes. Cyta (soeasy), Epic and Primetel sell prepaid SIMs and eSIMs. The number has to be registered to a named person. Epic accepts a passport, an EU ID, or a residence card or MEU1, MEU2 or MEU3 certificate depending on your nationality.",
			},
			{
				q: "Do I need proof of address for a mobile contract in Cyprus?",
				a: "Cablenet and Epic ask for an ID document and a proof of address, such as an electricity or water bill. Prepaid numbers only need registration with an ID document.",
			},
			{
				q: "Can I keep my number when I switch provider?",
				a: "Yes. Cablenet says number portability is free, and Cyta says transfers from other networks are free. Ask the new provider to arrange the transfer before you cancel the old line.",
			},
			{
				q: "Can I use an eSIM in Cyprus?",
				a: "Yes, with a phone that supports eSIM. Primetel says all its mobile plans are also available as an eSIM and Epic sells a Pay As You Go eSIM. Cyta lists eSIM on its FREEDOM plans and Cablenet has an eSIM page.",
			},
			{
				q: "What does it cost to leave a mobile contract early?",
				a: "Cablenet charges a €25 administration fee and Epic €27. Cyta's terms list €25 and count moving to another provider as ending the contract. Primetel applies an early termination policy and, if you took a device subsidy, you repay part of it.",
			},
		],
	},
	{
		slug: "cyprus-tax-deadlines",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Tax Department: default interest, monetary charges, administrative fines and additional tax, direct taxation (Greek)",
				url: "https://www.gov.cy/mof-tax/documents/tokos-yperimerias-chrimatikes-epivarynseis-dioikitika-prostima-prosthetos-foros/tokos-yperimerias-chrimatikes-epivarynseis-dioikitika-prostima-prosthetos-foros-amesis-forologias/",
			},
			{
				label: "Tax Department: default interest, general information (English)",
				url: "https://www.gov.cy/mof-tax/en/documents/default-interest-monetary-charges-administrative-fines-additional-tax/default-interest-monetary-charges-administrative-fines-additional-tax-general-information/",
			},
			{
				label: "Tax Department: Calendar of deadlines (event pages are in Greek)",
				url: "https://www.gov.cy/mof-tax/en/calendar/",
			},
			{
				label: "Tax Department: Individual income tax return (deadline, who must file, past deadlines)",
				url: "https://www.gov.cy/mof-tax/en/documents/forologiki-dilosi-eisodimatos-atomoy/",
			},
			{
				label: "Tax Department: Tax Reform 2026",
				url: "https://www.gov.cy/mof-tax/en/documents/forologiki-metarrythmisi-2026/",
			},
			{
				label: "Calendar: 2025 individual return deadline, 30 November 2026 (Greek)",
				url: "https://www.gov.cy/mof-tax/event/prothesmia-ypovolis-etisias-dilosis-eisodimatos-atomoy-ektos-aytoergodotoymenoy-2025/",
			},
			{
				label: "Calendar: 2025 self-employed return without audited accounts, 30 November 2026 (Greek)",
				url: "https://www.gov.cy/mof-tax/event/prothesmia-ypovolis-dilosis-eisodimatos-apo-aytoergodotoymeno-choris-ypochreosi-ypovolis-exelegmenon-oikonomikon-katastaseon-gia-to-etos-2025/",
			},
			{
				label: "Calendar: provisional tax, second instalment, 31 December 2026 (Greek)",
				url: "https://www.gov.cy/mof-tax/event/ypovoli-ypologismoy-prosorinis-forologias-kai-pliromi-tis-deyteris-apo-dyo-doseis-prosorinoy-foroy-gia-nomika-prosopa-kai-fysika-prosopa-poy-ypovalloyn-exelegmenoys-logariasmoys-i-einai-misthotoi-me/",
			},
			{
				label: "Calendar: provisional GHS contribution for the self-employed, second half of 2026 (Greek)",
				url: "https://www.gov.cy/mof-tax/event/prothesmia-ypovolis-prosorinis-forologias-gesy-se-eisodima-aytoergodotoymenoy-2o-examino-2026/",
			},
			{
				label: "Calendar: Special Defence Contribution on foreign rent, dividends and interest, 1 July to 31 December 2026 (Greek)",
				url: "https://www.gov.cy/mof-tax/event/prothesmia-pliromis-ektaktis-amyntikis-eisforas-eae-epi-ton-enoikion-merismaton-i-tokon-sta-opoia-den-egine-parakratisi-stin-pigi-apo-piges-ektos-tis-dimokratias-gia-tin-periodo-01-07-2026/",
			},
			{
				label: "Calendar: return with audited accounts for 2025, 31 March 2027 (Greek)",
				url: "https://www.gov.cy/mof-tax/en/calendar/",
			},
			{
				label: "Calendar: PAYE return for December 2026, 31 January 2027 (Greek)",
				url: "https://www.gov.cy/mof-tax/event/prothesmia-ypovolis-dilosis-paye-gia-ton-dekemvrio-2026/",
			},
		],
		category: "tax",
		title: "Cyprus Tax Deadlines 2026 and 2027: Return, Provisional Tax, GHS and Special Defence Contribution",
		description:
			"Cyprus tax deadlines for the end of 2026 and 2027, taken from the Tax Department's own calendar and pages: the 2025 return, provisional tax, GHS, Special Defence Contribution, PAYE and VAT.",
		sections: [
			{
				heading: "Short Answer",
				body: "The Tax Department publishes a calendar of deadlines at gov.cy/mof-tax. This guide is built from that calendar and the Department's own return page, read on 11 December 2026. The calendar entries are written in Greek.\n\nWhat is still open: 31 December 2026 is the last day for the second provisional tax instalment, the provisional GHS (health contribution) payment for the self-employed, and Special Defence Contribution on foreign rent, dividends and interest for July to December 2026. The 2025 individual return is closed: its last day was 30 November 2026.\n\nWhat is next: PAYE for December on 31 January 2027, company returns for 2024 on 28 February 2027, and the annual PAYE return and the 2025 return for people with audited accounts on 31 March 2027. The 2026 individual return has no date in the calendar yet. For the step-by-step filing process, see our [Cyprus tax return filing guide](/guides/cyprus-tax-return-filing/), and for reminders use the [tax filing calendar tool](/tools/tax-filing-calendar/).",
			},
			{
				heading: "Individual Income Tax Return",
				body: "By law the deadline for a return is 31 July of the following year (Article 5 of the Tax Assessment and Collection Law). The Council of Ministers can extend it by decree on the Tax Commissioner's recommendation (Article 13(1)), and it often does. The Department's return page lists these deadlines: tax year 2024, 15 October 2025; 2023, 30 November 2024; 2022, 31 October 2023; 2021, 31 August 2022.\n\nTax year 2025: the calendar lists 30 November 2026 for the individual return, and the same date for self-employed people who do not need audited accounts. The return page itself still says 31 October 2026, so the calendar entry, which was updated on 6 November 2026, is the later one. Both dates have passed. If you have not filed the 2025 return, file now through TAXISnet. The fines and interest the Department lists are in the penalties section below. Before the 2026 reform you had to file for 2025 if your gross income was over €19,500.\n\nTax year 2026: the return is filed only on the new Tax For All platform. The statutory date is 31 July 2027 unless it is extended, and the calendar has no 2027 date for it yet. Since 2026 you must file if you are a Cyprus tax resident with taxable income, or if you are a resident aged 25 to 70, even with no income. Residents under 25 or over 70 with no income do not have to file.",
			},
			{
				heading: "Self-Employed and People With Audited Accounts",
				body: "Self-employed people who do not need audited accounts: the 2025 return was due 30 November 2026. Their GHS self-assessment for 2025 was due 31 July 2026.\n\nPeople who prepare audited financial statements: the calendar lists 31 March 2027 for the 2025 individual return, and 1 August 2026 for the final 2025 tax payment under self-assessment, which has passed. The company return (TF4) and the return of an individual with accounts (TF1Log) for the year 2024 are due 28 February 2027.\n\nIf you also run a company, the calendar lists a separate self-assessment date for company tax, 1 August 2026 for the year 2025.",
			},
			{
				heading: "Provisional Tax and GHS Instalments",
				body: "Provisional tax is paid in two instalments. The calendar lists 31 July 2026 and 31 December 2026, each with a calculation of provisional tax to submit. It applies to companies and to individuals who submit audited accounts or who are employees with income from other sources as well. The titles of the 2026 entries name the year 2025, so check with the Department which year your instalment is for.\n\nSelf-employed people also pay provisional GHS (health system) contributions twice: for the first half of 2026 by 31 July 2026, and for the second half by 31 December 2026. Self-assessment of GHS on other income for 2025 was due 31 July 2026, and on interest and dividends received without GHS withheld at source, 30 June 2026.\n\nThe calendar has not published 2027 instalment dates yet.",
			},
			{
				heading: "Special Defence Contribution on Foreign Income",
				body: "Rent, dividends or interest you receive from sources outside Cyprus have no Special Defence Contribution (SDC) withheld at source. The SDC on them is paid in two half-year periods: for January to June 2026 by 30 June 2026, and for July to December 2026 by 31 December 2026.\n\nSDC withheld by a Cypriot payer on dividends or interest is due by the end of the following month, for example 31 December 2026 for payments made in November 2026. The same monthly pattern applies to GHS withheld on dividends, interest, officials' pensions and employee benefits.",
			},
			{
				heading: "Employers and VAT",
				body: "Employers file a monthly PAYE return by the last day of the following month, for example 30 November 2026 for October, 31 December 2026 for November and 31 January 2027 for December. The annual PAYE return for 2025 was due 30 November 2026, and the one for 2026 is due 31 March 2027.\n\nVAT returns are quarterly and the payment is due with the return. The calendar lists most quarters for the 10th of the month, for example 10 December 2026 for August to October 2026, and a few for the 20th, for example 20 January 2026. No 2027 VAT dates are published yet, so check the calendar for yours.",
			},
			{
				heading: "Penalties and Interest for Late Filing or Payment",
				body: "The Tax Department lists its fines, charges and interest on one page for direct taxes. The page is in Greek and was read on 11 December 2026. It lists the amounts in two periods, up to 31 December 2025 and from 1 January 2026, and does not say which one applies to a 2025 return filed now, so confirm with the Department.\n\nLate return (personal income tax): a fine of €100 up to 31 December 2025, and €150 for an individual from 1 January 2026. If you still do not file after the Department sends a notice, the fine is €100 or €200 up to 31 December 2025 and €300 for an individual from 1 January 2026. The fine is not charged if you file by a later deadline the Tax Commissioner announced publicly. The conditions and exceptions are in Article 50A of Law 4/1978.\n\nLate payment of tax: a 5% charge, and another 5% if it is still unpaid after two months.\n\nDefault interest: the Single Public Default Rate is 3.50% a year from 1 January 2026. It applies where the tax law provides for it, and some taxes have their own rate or charge. The rate was 5.50% in 2025 and 5.00% in 2024.\n\nEmployers: tax withheld under PAYE but not paid carries interest after one month from the end of the month of withholding, plus 1% for each month of delay. Late health contributions withheld and paid through the Department carry 1% a month plus interest.",
			},
			{
				heading: "Dates at a Glance",
				body: "31 December 2026: second provisional tax instalment; provisional GHS for the second half of 2026 (self-employed); SDC on foreign rent, dividends and interest for July to December 2026; PAYE for November 2026.\n\n31 January 2027: PAYE for December 2026.\n\n28 February 2027: company return (TF4) and individual return with accounts (TF1Log) for 2024.\n\n31 March 2027: annual PAYE return for 2026; individual return for 2025 for people with audited accounts.\n\n31 July 2027: statutory deadline for the 2026 individual return, unless extended. Not yet in the calendar.\n\nDates move: the Council of Ministers extends return deadlines most years, so check gov.cy/mof-tax before you rely on any date here.",
			},
			{
				heading: "What Changed From 2026",
				body: "The 2026 tax reform changed three things that matter for deadlines. Returns for 2026 onwards go through Tax For All instead of TAXISnet. The filing duty now covers every resident with taxable income and every resident aged 25 to 70. The tax-free band rose from €19,500 to €22,000, and the bands above it are 20% to €32,000, 25% to €42,000, 30% to €72,000 and 35% above that.\n\nEmployees claim deductions on the 2026 form T.D.59A. See our [tax filing calendar tool](/tools/tax-filing-calendar/) to plan the year and the [Cyprus tax return filing guide](/guides/cyprus-tax-return-filing/) for the filing steps.",
			},
		],
		faqs: [
			{
				q: "What is the deadline for the Cyprus tax return?",
				a: "By law it is 31 July of the following year, but the Council of Ministers often extends it. The 2025 return was extended to 30 November 2026 in the Tax Department's calendar. The 2026 return has no date in the calendar yet, and the statutory date is 31 July 2027.",
			},
			{
				q: "Can I still file my 2025 Cyprus tax return?",
				a: "Yes, you can still file it, but the deadline was 30 November 2026 and has passed. The Tax Department's return page still showed 31 October 2026. The Department lists a fine for a late return and interest and a charge on late payment, set out in the penalties section of this guide. It does not say which amount applies to a 2025 return filed now, so confirm with the Department.",
			},
			{
				q: "When is provisional tax due in Cyprus?",
				a: "The Tax Department's calendar lists two instalments, 31 July and 31 December 2026. The 31 December 2026 deadline is still open. The calendar titles name the year 2025, so confirm the year with the Department.",
			},
			{
				q: "Do I have to file a Cyprus tax return if I have no income?",
				a: "From tax year 2026, a Cyprus tax resident aged 25 to 70 must file even with no income. Residents under 25 or over 70 with no gross income are exempt.",
			},
			{
				q: "Where do I find the official Cyprus tax deadlines?",
				a: "The Tax Department's calendar at gov.cy/mof-tax/en/calendar lists them, but the entries are in Greek. The return page in English lists the individual return deadlines and the past years.",
			},
		],
	},
	{
		slug: "property-management-cyprus",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Real Estate Agents Law 71(I)/2010, official English text (Business in Cyprus, gov.cy)",
				url: "https://www.businessincyprus.gov.cy/wp-content/uploads/2020/07/Real-Estate-Agents-Law-71I-2010-20171.pdf",
			},
			{
				label: "Maximus: short-term rental management",
				url: "https://maximuscyprus.com/en/short-term-rental-management",
			},
			{
				label: "Maximus: long-term rental management",
				url: "https://maximuscyprus.com/en/long-term-rental-management",
			},
			{
				label: "STAY Short Lets: property management and FAQ",
				url: "https://stayshortlets.com/property-management/",
			},
			{
				label: "STAY Short Lets: guaranteed income programme",
				url: "https://stayshortlets.com/guaranteed-income-program/",
			},
			{
				label: "BluCove Stays: owner fees",
				url: "https://blucovestays.com/owners/fees",
			},
			{
				label: "BluCove Stays: owner FAQ",
				url: "https://blucovestays.com/owners/faq",
			},
			{
				label: "Pafilia: services (Blue Orange property management and rentals)",
				url: "https://www.pafilia.com/services/",
			},
			{
				label: "Aristo Developers: services (rentals programme)",
				url: "https://www.aristodevelopers.com/about-aristo-developers/services",
			},
			{
				label: "DOM Real Estate: home page",
				url: "https://www.dom.com.cy/",
			},
			{
				label: "NiSea: home page",
				url: "https://nisea.cy/",
			},
			{
				label: "Ledra Estates: home page",
				url: "https://www.ledraestates.com/",
			},
			{
				label: "RE/MAX Cyprus: home page",
				url: "https://www.remax.com.cy/",
			},
		],
		category: "property",
		title: "Property Management in Cyprus 2026: What Managers Do, What They Charge and What to Check",
		description:
			"Property management in Cyprus: what managers do, the fees companies publish (10% to 25% for holiday lets), registration checks, contract terms, and Limassol and Larnaca notes.",
		sections: [
			{
				heading: "Short Answer",
				body: "A property manager in Cyprus looks after a home for an owner who is not there: finding guests or tenants, collecting rent, arranging cleaning and repairs, and reporting the money. Almost none of the companies in our [property management directory](/sections/property-management/) publish a price for long-term lets. The ones that publish a fee all do short-term holiday lets, and they quote 10% to 25% of booking income.\n\nThis guide is built from the companies' own pages, read on 11 December 2026, and from the Real Estate Agents Law on an official gov.cy page. Where a page says nothing, the guide says so. It does not compare service quality, because we read no reviews and tested no one.\n\nTwo things to settle before signing: whether the company is a registered real estate agent if it finds you a tenant, and what the written contract says about fees, notice and what is not covered.",
			},
			{
				heading: "What Property Managers Do",
				body: "The services named on the pages we read:\n\nShort-term (holiday) lets. Maximus lists Airbnb and Booking.com setup, pricing, cleaning and guest support, with a monthly income and expense report in English. STAY lists listing creation, dynamic pricing, guest rental agreements and damage deposit collection, registration in the Self Catering Accommodation Register, owner payment reporting and maintenance. BluCove lists cleaning, guest communication, listing management, maintenance coordination and regulatory compliance support.\n\nLong-term lets. Maximus lists tenant sourcing and screening, contracts, rent monitoring, repairs, deposits and end-of-tenancy settlements, with periodic reports in English. STAY runs a guaranteed income programme in which it rents the property long term and pays the owner a fixed amount. The amount is not published.\n\nDeveloper arms. Aristo Developers lists a rentals programme with online promotion and a booking system. Pafilia says its subsidiary Blue Orange manages 50 projects for over 2,000 clients, with landscaping, gardening, pool upkeep, general maintenance and property insurance. Neither page states a fee.\n\nServices differ by company, and Pafilia's own FAQ says what is available depends on the property and the arrangement. Ask for the service list in writing.",
			},
			{
				heading: "What the Providers Say About Fees",
				body: "Fees published on the companies' own pages, as read on 11 December 2026:\n\nBluCove (Paphos district): the full-service model is 15% to 25% of booking revenue, deducted from bookings, with no setup fee. It also offers a fixed monthly income model with no management fee. The percentage varies by property type and services.\n\nSTAY: its listing management agreement is a fixed 10% commission. Its FAQ says the commission depends on the property profile, including location, number of bedrooms and guest amenities.\n\nMaximus (Paphos and Peyia): for short-term lets the management fee is worked out monthly on the booking payments it receives, before property expenses. The written proposal sets out the fee, VAT and any separate setup costs. For long-term lets the page says the fee depends on the property and the scope of work.\n\nNo fee was published on the pages we read for Aristo Developers, Pafilia and NiSea. For DOM Real Estate, Ledra Estates and RE/MAX Cyprus we found no management page at all, and the Danos site blocked us. So there is no price to quote for a typical long-term management contract. Get at least two written quotes.\n\nCheck what the percentage is taken from (booking income or rent), whether VAT is added, and what is excluded. BluCove says major structural repairs, property insurance and utility bills are not included.",
			},
			{
				heading: "What to Check Before You Hire",
				body: "Registration. Under the Real Estate Agents Law 71(I)/2010 (official English text consolidated to 2017; later amendments may exist), a real estate agent is a person who is paid for mediating a real estate transaction, and a transaction includes a lease of more than one month. The law bars anyone from acting as an agent, or claiming or collecting remuneration for agent work, unless they are registered and hold a valid annual licence. Under Article 27 an agency agreement with an unregistered or unlicensed agent is invalid. The law does not mention property management as such, so a firm that only collects rent and arranges repairs may fall outside it, but a firm that finds you a tenant is mediating a lease. Ask which applies, and ask for the registration number. Several agencies print theirs on their sites: DOM Real Estate shows registration no. 1100 and licence 338/E, and NiSea shows R.N. 1378 and L.N. 690/E. Check any number with the Real Estate Agents Registry Council.\n\nContract terms. Ask in writing for: the fee and what it is a percentage of; the minimum term; the notice period (STAY says 30 days, the other pages say nothing); who holds deposits and rent, and how fast it is paid to you; how often you get reports and in which language (Maximus says its reports are in English); who pays for repairs and above what amount you must approve them; and what happens to the booking calendar or tenant if you leave.\n\nExclusions. Ask what is not covered, such as structural repairs, insurance and utilities.\n\nShort-term lets. A holiday let needs its own registration. BluCove says it handles registration with the Deputy Ministry of Tourism for its owners, and STAY lists registration in the Self Catering Accommodation Register as a service. See our [short-term rental guide](/guides/airbnb-short-term-rental-cyprus/) for the rules.",
			},
			{
				heading: "Limassol and Larnaca",
				body: "Limassol. Aristo Developers' home page names Limassol and Paphos, and its services page lists a rentals programme but no fees. Pafilia's resale arm names the Limassol district, while its Blue Orange rentals page names no city. NiSea is a licensed agency with a Limassol office address and lists properties in Limassol, Paphos, Larnaca, Famagusta and the capital, but the pages we read describe sales, not management. DOM Real Estate lists Limassol among its markets but describes no management service on its home page.\n\nLarnaca. We found no company whose own page describes a management service in Larnaca. DOM Real Estate names Larnaca among its markets, and RE/MAX Cyprus lets you search Larnaca properties, but neither page we read describes management. Danos lists Larnaca in our directory, but its site blocked our reading, so we could not check it. If you own in Larnaca, ask any company where its staff and contractors are based and how quickly they can reach the property.\n\nOur directory entries for some of these companies are broader than their own pages. Treat the directory as a list of companies to contact, not as proof of a service.",
			},
			{
				heading: "Tax and Rules for Owners",
				body: "Rent from a Cyprus property is taxable income in Cyprus, including for non-resident owners. Our [rental income tax guide](/guides/rental-income-tax-cyprus/) covers the 2026 rules, including the electronic rent payment rule from 1 July 2026, and our [rental transition guide](/guides/rental-transition-guide/) covers moving from one tenancy to another. A manager does not file your return for you unless the contract says it does, so ask whether tax filing is included.",
			},
		],
		faqs: [
			{
				q: "How much does property management cost in Cyprus?",
				a: "The companies that publish a fee all manage short-term holiday lets: BluCove says 15% to 25% of booking revenue, and STAY says a fixed 10% commission in its listing management agreement. Maximus sets the fee in a written proposal. No company we read published a long-term management fee, so ask for written quotes.",
			},
			{
				q: "Does my property manager need to be a licensed real estate agent?",
				a: "If the company finds you a tenant, it is mediating a lease of more than one month, which the Real Estate Agents Law treats as a real estate transaction, so it must be registered with a valid annual licence. The law says nothing about management as such. Ask for the registration number and check it with the Real Estate Agents Registry Council.",
			},
			{
				q: "Can I cancel a management contract?",
				a: "STAY says you can cancel at any time with 30 days' notice. The other companies we read do not state a minimum term or notice period, so get both in the contract before you sign.",
			},
			{
				q: "Do I still pay tax if a manager handles everything?",
				a: "Yes. The rent is your income. See our [rental income tax guide](/guides/rental-income-tax-cyprus/), and ask the company whether any tax filing is part of its service.",
			},
		],
	},
	{
		slug: "halal-kosher-food-cyprus",
		datePublished: "2026-12-11",
		dateModified: "2026-12-11",
		lastChecked: "2026-12-11",
		sources: [
			{
				label: "Regulation (EC) No 1099/2009 on the protection of animals at the time of killing, EUR-Lex (Articles 4 and 26)",
				url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32009R1099",
			},
			{
				label: "Chabad of Limassol: kosher restaurants and food",
				url: "https://chabadlimassol.com/kosher-in-limassol",
			},
			{
				label: "Chabad of Limassol: kosher supermarket guide",
				url: "https://chabadlimassol.com/kosher-in-limassol/supermarket-guide",
			},
			{
				label: "Chabad of Limassol: Allenby",
				url: "https://chabadlimassol.com/kosher/allenby",
			},
			{
				label: "Chabad of Limassol: Kosher Limassol (grocery)",
				url: "https://chabadlimassol.com/kosher/kosher-limassol",
			},
			{
				label: "Watar Ziryab (Larnaca): home page",
				url: "https://www.watarziryab-cyprus.com/",
			},
			{
				label: "Cairo Food Halal (Limassol) on Wolt",
				url: "https://wolt.com/en/cyp/limassol/restaurant/cairo",
			},
			{
				label: "Amir Butchery Halal (Paphos) on Wolt",
				url: "https://wolt.com/en/cyp/paphos/venue/amir-butchery",
			},
			{
				label: "Maqam Al-Sultan (Larnaca): home page",
				url: "https://maqamalsultan.com/",
			},
			{
				label: "ZAATAR Food Arts (Ayia Napa): home page",
				url: "https://www.zaatarfoodarts.com/",
			},
		],
		category: "lifestyle",
		title: "Halal and Kosher Food in Cyprus 2026: What the Venues Say and What to Ask",
		description:
			"Halal and kosher food in Cyprus: the kosher restaurants and grocery Chabad of Limassol lists and who supervises them, which halal venues say so themselves, and what to ask before you eat.",
		sections: [
			{
				heading: "Short Answer",
				body: "Kosher food in Cyprus is concentrated in Limassol. Chabad of Limassol lists six kosher places on its own pages: a grocery, restaurants and a deli, and it names the supervisor for only one of them (Allenby). Halal food is mostly Arabic, Lebanese and Syrian restaurants and butchers in Limassol, Larnaca, Paphos and Ayia Napa. We found no Cyprus halal certifier named on any page we read, so halal status comes from the venue's own word.\n\nThis guide was built from the venues' own pages and Chabad of Limassol's pages, read on 11 December 2026, plus the EU slaughter regulation on EUR-Lex. It does not rate food quality, and we did not visit or taste anything. For a full list by city, use our [halal and kosher directory](/sections/halal-kosher/).",
			},
			{
				heading: "Kosher in Limassol: What Chabad Lists",
				body: "Chabad of Limassol keeps a page of kosher establishments in Limassol, each with a kosher level and an address. Here is what the pages say, as read on 11 December 2026:\n\nAllenby, Porfyriou Dikaiou 5. A meat and fish restaurant at the Mehadrin level, the stricter standard. The page names Rabbi Yair Baitz as supervisor, gives Chabad Limassol as the certification and links a kosher certificate. Phone +357 25363770. It lists no reservations, walk-in only.\n\nKosher Limassol, Porfuriou Dikaiou 5. A kosher grocery at the Mehadrin level that sells challah, dairy, meat, pantry staples and holiday specials, with delivery on Wolt. Phone +357 95 167764. The page does not name a supervisor.\n\nMoses Kosher, Theklas Lysioti 23. One family-style restaurant with two entries: a dairy one at the Mehadrin level and a meat one at the standard level. Phone +357 94 624103.\n\nAsado kosher, Dimitri Mitropoulou 10. A kosher meat restaurant with grilled steaks, burgers and Israeli dishes, at the standard level. Phone +357 99 774414.\n\nDelicateso, Georgiou Griva Digeni 5. A kosher meat deli with sandwiches, salads and meals, at the standard level. Phone +357 99 991225.\n\nHoni Poke & Sushi Makariou, Archbishop Makarios III Avenue 201, shop E. Kosher poke bowls and sushi, at the standard level, with delivery and takeaway. Phone +357 70 000221.\n\nChabad describes the standard level as \"standard rabbinic supervision\" and Mehadrin as the stricter standard. Except for Allenby, the pages we read do not say which rabbi or body supervises each place, so ask Chabad if that matters to you. The pages also show opening hours for some places, with Shabbat closed. Hours change, so check before a trip.",
			},
			{
				heading: "Kosher Shopping and Packaged Food",
				body: "Chabad's supermarket guide says Cyprus has no local kosher-certified factories, and that Limassol's larger supermarkets carry imported certified products. It names Alphamega (the largest kosher-friendly selection, with an Israeli and imports aisle), Sklavenitis (European kosher biscuits and chocolates, with a check of the bottle for olive oil) and Papantoniou (Israeli imports with Rabbanut or Badatz marks).\n\nIts rules of thumb: for processed food, look for a recognised certifier's symbol on the pack, such as OU, OK, Star-K, KLBD, Badatz or the Israeli Rabbanut. A plain letter K on its own is not a certification. Supermarket own brands are almost never certified. Stock changes week to week, and manufacturers can drop a certification without notice, so check the current pack. Chabad invites people to send a photo of a label on WhatsApp before buying.",
			},
			{
				heading: "Halal: What the Venues Say Themselves",
				body: "We could not find a Cyprus halal certifier named on any venue page, so treat every halal claim below as the venue's own statement, not a certificate we have seen.\n\nWatar Ziryab, Larnaca. Its own home page calls itself the \"Best Halal Restaurant in Cyprus\" and says it serves halal food. It also describes Middle Eastern and Lebanese cooking.\n\nCairo Food Halal, Limassol. Halal is in the trading name on Wolt, where it is listed as an Arabic restaurant at 189 Christodoulou Chatzipavlou Street.\n\nAmir Butchery Halal, Paphos. Halal is in the trading name on Wolt, where it is listed as a meat and fish store at Arch. Makariou III Avenue 1e, with delivery.\n\nSome venues in our directory do not say halal on their own home pages. We read the home pages of the Syrian Restaurant in Limassol, Maqam Al-Sultan in Larnaca and ZAATAR Food Arts in Ayia Napa and found no halal statement on them. Our directory lists them from third-party listings, and the Maqam Al-Sultan directory entry notes that the staff gave a verbal assurance. For these, ask the staff directly.\n\nAlcohol is served at some restaurants that cook Arabic food, and the pages we read do not say which. If that matters, ask when you book.",
			},
			{
				heading: "What the EU Rules Say About Religious Slaughter",
				body: "Under EU Regulation 1099/2009, animals must be stunned before slaughter. Article 4(4) says that for animals killed under religious rites, the stunning requirement does not apply if the slaughter takes place in a slaughterhouse. Article 26(2)(c) lets each member state adopt stricter national rules for religious slaughter. We did not find or read Cyprus's own rules, so we cannot say what Cyprus requires. If the source of the meat matters to you, ask the butcher or restaurant where the animals were slaughtered and who supervised it.",
			},
			{
				heading: "What to Ask Before You Eat",
				body: "For kosher: which supervisor or rabbi certifies the place, whether the certificate is current, and whether the kitchen is meat or dairy. Ask Chabad of Limassol if you need to know who stands behind a venue, because most of its pages do not say.\n\nFor halal: whether the meat itself is halal, who supplies it, and whether there is any certificate they can show. A halal name or a halal statement on a home page is not the same as a certificate, and we found no certifier named on the pages we read.\n\nFor both: confirm opening hours and delivery on the day, because the pages we read can be out of date. Our directory lists places we could find, and it is not an endorsement.",
			},
			{
				heading: "Beyond Limassol",
				body: "The kosher places Chabad lists are all in Limassol. We found no kosher venue page for Larnaca, Paphos or Ayia Napa. The halal venues we found are in Limassol, Larnaca, Paphos and Ayia Napa. For groceries, our [international grocery guide](/sections/international-grocery/) covers where to find imported food, and our [religious services section](/sections/religious-services/) lists places of worship.",
			},
		],
		faqs: [
			{
				q: "Where can I find kosher food in Cyprus?",
				a: "Chabad of Limassol lists six kosher places in Limassol: the grocery Kosher Limassol, the restaurants Allenby, Moses Kosher, Asado kosher, Honi Poke & Sushi, and the deli Delicateso. Their pages name a supervisor only for Allenby (Rabbi Yair Baitz). We found no kosher venue page outside Limassol.",
			},
			{
				q: "Is there kosher food in the supermarkets?",
				a: "Chabad's supermarket guide says Alphamega, Sklavenitis and Papantoniou in Limassol carry imported certified products, and that Cyprus has no local kosher-certified factories. Check each pack for a recognised certifier's symbol, because a plain K is not a certification and stock changes.",
			},
			{
				q: "Is halal food certified in Cyprus?",
				a: "We found no Cyprus halal certifier named on any page we read. Watar Ziryab in Larnaca says on its own site that it serves halal food, and two Wolt listings carry halal in their names. That is the venue's own statement, so ask whether they have a certificate.",
			},
			{
				q: "Does EU law require animals to be stunned before slaughter?",
				a: "Yes, Regulation 1099/2009 requires stunning, but Article 4(4) exempts slaughter under religious rites if it takes place in a slaughterhouse. Article 26 lets member states add stricter national rules. We did not read Cyprus's own rules.",
			},
		],
	},
	{
		slug: "kids-camps-after-school-activities-cyprus",
		datePublished: "2026-12-12",
		dateModified: "2026-12-12",
		lastChecked: "2026-12-12",
		sources: [
			{
				label: "Ministry of Education, Department of Primary Education: Public Summer Schools",
				url: "https://www.moec.gov.cy/dde/en/public_summer_schools.html",
			},
			{
				label: "Ministry of Education: list of public primary summer schools by district (PDF)",
				url: "https://sch.cy/mc/363/en_therina_dimosia_dimotika_scholeia.pdf",
			},
			{
				label: "Ministry of Education: list of public pre-primary summer schools by district (PDF)",
				url: "https://sch.cy/mc/363/en_therina_dimosia_nipiagogeia.pdf",
			},
			{
				label: "Politis, 5 May 2026: Number of Summer Public Schools Rises to 64 (reporting a Ministry announcement)",
				url: "https://en.politis.com.cy/social-lens/1002843/number-of-summer-public-schools-rises-to-64",
			},
			{
				label: "Ministry of Education, Department of Primary Education: All-Day schools",
				url: "https://moec.gov.cy/dde/en/allday_primary.html",
			},
			{
				label: "Ministry of Education: operation of all-day optional schools",
				url: "https://moec.gov.cy/dde/en/infoserv_optional_all_day_operation.html",
			},
			{
				label: "Ministry of Education: start and end of the school year, lesson hours",
				url: "https://www.moec.gov.cy/dde/en/school_year.html",
			},
			{
				label: "Limassol Municipality: Municipal Open School",
				url: "https://www.limassol.org.cy/en/anoixto-sxoleio",
			},
			{
				label: "International School of Paphos: Summer Camp 2026",
				url: "https://www.paphosinternationalschool.com/isop-summer-camp-2026/",
			},
			{
				label: "International School of Paphos: Extended Day Programme",
				url: "https://www.paphosinternationalschool.com/school-life/extended-day/",
			},
			{
				label: "Limassol Nautical Club: Summer camp 2026",
				url: "https://www.limassolnauticalclub.com/en/summer-camp-26",
			},
		],
		category: "family",
		title: "Kids Camps and After-School Activities in Cyprus: Free Summer Schools, Camps and Costs",
		description:
			"Kids camps and after-school options in Cyprus: free public summer schools, school-run and club camps with 2026 prices, all-day schools and municipal Open School fees, and what to ask before you book.",
		sections: [
			{
				heading: "Short Answer",
				body: "Cyprus has three kinds of cover for the long gaps in the school day and year. Public summer schools run by the Ministry of Education are free and last about five weeks from the start of the summer holidays. Private camps, run by schools and clubs, charge weekly fees: in 2026 the two we read cost €145 a week (International School of Paphos) and €100 for one week rising to €570 for six (Limassol Nautical Club, before discounts). For the school year, state all-day schools, municipal programmes such as Limassol's Open School and private schools' extended days fill the afternoons.\n\nThis guide uses the Ministry of Education's own pages, Limassol Municipality's Open School page and two providers' own 2026 camp pages, read on 12 December 2026. It does not rate any provider, and we did not visit. Dates and prices change every year, so use the 2026 figures as a guide and confirm the next season with each provider. For longer lists, see our [summer camps directory](/sections/summer-camps/) and [after-school activities directory](/sections/after-school-activities/).",
			},
			{
				heading: "Free Public Summer Schools",
				body: "The Ministry of Education, Sport and Youth introduced Public Summer Schools in the summer of 2015. Its page says they run creative and recreational activities from the first day of the summer holidays for five weeks, that priority goes to children from a disadvantaged socioeconomic background, and that the programme can include artistic expression, music, theatre, dancing, IT and group games, with a healthy breakfast.\n\nFor 2026, Politis reported on 5 May 2026, citing a Ministry announcement, that 64 summer public schools would run from 22 June to 24 July 2026 in all five districts. The programme is free for all children. Parents pay only towards meals for children who stay for the afternoon. The day runs from 7:45 to 13:05, or until 16:00 for children who opt for the afternoon. It also continues the Greek language programme for children with a migrant background. The report says to ask your child's school for details.\n\nThe Ministry publishes lists of the public primary and pre-primary summer schools by district, with each school's address and phone, as PDFs. For questions, its Public Summer Schools Office lists the email therina-scholeia@schools.ac.cy and the phone 22806336. We found no registration date for 2026 on an official page, so ask the office or the school early in the spring.",
			},
			{
				heading: "Private Camps: Two 2026 Examples With Prices",
				body: "International School of Paphos ran a six-week camp from 22 June to 31 July 2026 for ages 4 to 16, from 08:00 to 13:00, at €145 a week. Its page says each child gets a daily snack box with a baguette or wrap, juice, fruit and cake, with vegetarian options, and that a summer à la carte menu costs extra. Monday to Thursday follow a weekly theme, such as Galactic Explorers and Inventor's Workshop, and Fridays have an event such as Sports Day or Water Games Day. The page says the school is registered with the Ministry of Education, Sport and Youth. Contact: +357 26 821700, info@isop-ed.org.\n\nLimassol Nautical Club ran a 2026 camp with three age groups: 5 to 6 years (born 2020 and 2021), 7 to 10 (born 2016 to 2019) and 11 to 12 (born 2014 and 2015). It lists swimming, water polo, kayak, snorkelling, gymnastics, arts and crafts, Greek traditional dancing and trips. Opening hours are 7:30 to 13:00, and sea and beach lessons are 8:00 to 10:15 with the rest indoors or in the shade. Normal fees on the page rise by week: €100 for one week, €200 for two, €300 for three, €400 for four, €475 for five (a 5% discount) and €570 for six, plus a €25 registration fee. Members and athletes get 10% off, and a second or third child 5%. All discounts need a code from the club office (+357 25 318181, 9:00 to 13:00), and the page says no refunds are made if you pay without it. The page we read gave no start date. Contact: info@limassolnauticalclub.com.",
			},
			{
				heading: "State All-Day Schools",
				body: "State primary schools can run an afternoon programme. In an optional all-day school, the Ministry says, the programme runs from October to May, four times a week, until 15:00 or 16:00 depending on the zone. The afternoon has periods for homework, supportive teaching and optional subjects such as English, IT, music, physical education, art, and design and technology. Parents pay for meals, and the Ministry subsidises meals for pupils in financial need.\n\nTo operate as an all-day school, a school needs the Minister's approval after its parents' association applies, and a minimum number of children must show interest. So whether your local school has one depends on that school.\n\nThe Ministry also runs an all-day compulsory model on a pilot basis in 14 primary schools. It operates Monday, Tuesday, Thursday and Friday from 7:45 to 16:00, with a meal on those four days and no homework.\n\nA normal state school day, by contrast, runs from 7:45 to 13:05, Monday to Friday, according to the Ministry. That gap from 13:05 is what most after-school options cover. Our [schools in Cyprus guide](/guides/schools-in-cyprus/) and [child registration guide](/guides/child-registration-guide/) cover how to enrol.",
			},
			{
				heading: "Municipal Open School: Limassol's Fees",
				body: "Limassol Municipality's Open School uses school buildings as centres for culture, sport and artistic creation, with programmes for children, teenagers and adults. Its page, in its 15th year, lists fees for the 2025-2026 school year: €60 a year for 1-hour courses, €70 for 1.5-hour courses, €80 for 2-hour courses, €90 for 1.5-hour lessons twice a week, €50 a month for individual lessons, €60 a month for creative employment, and €20 per speech therapy session. Each further child in the same family gets €10 off, and the page lists free places for unaccompanied children and children's shelter residents.\n\nThe page names a coordinator for registration questions. We read only Limassol's page, so we cannot say what other municipalities charge. Ask your own municipality whether it runs a similar programme, and check the new year's fees, because the figures above are for 2025-2026.",
			},
			{
				heading: "Private Schools' Extended Day",
				body: "Some private schools open their after-school care to families. International School of Paphos' Extended Day Programme covers ages 2.5 to 12. The kindergarten programme (ages 2.5 to 4) runs 14:00 to 15:30 for €100 a month, with a hot meal, rest spaces and fruit. For primary children, the page lists 13:05 to 14:15 programmes at €1,000 a year, an optional lunch break from 14:15 to 14:45 and an enrichment programme from 14:45 to 15:30 at €800 a year. The school also runs clubs, some free and some run by outside organisers for a fee, from September to May. Clubs change each year depending on demand.\n\nWe read the page of one school. If your child is at a private school, ask it directly what it offers and what it costs.",
			},
			{
				heading: "What to Ask Before You Book",
				body: "For camps: the exact dates, hours and weekly fee, whether you can book single weeks, what is included such as snacks or lunch, how the heat is handled for outdoor activity (the Limassol Nautical Club page moves sea lessons to the morning and the rest to the shade), and the refund policy. Ask about discount codes before paying, since the club's page says it refunds nothing if you pay without one.\n\nFor after-school: the start and end time, the age group, whether a meal is included, the fee per year or per month, and whether the place is guaranteed for the whole school year. For state all-day schools, ask the school whether it has been approved to run one.\n\nFor public summer schools: ask the Public Summer Schools Office or the school how to register and how priority is decided, because the Ministry says priority goes to children from a disadvantaged socioeconomic background.",
			},
		],
		faqs: [
			{
				q: "Are there free summer camps in Cyprus?",
				a: "Yes. The Ministry of Education runs Public Summer Schools, which Politis reported as free for all children in 2026, with 64 schools open from 22 June to 24 July. Parents pay only for meals if a child stays for the afternoon. The Ministry says priority goes to children from a disadvantaged socioeconomic background.",
			},
			{
				q: "How much does a summer camp cost in Cyprus?",
				a: "It depends on the camp. In 2026, International School of Paphos charged €145 a week and Limassol Nautical Club charged €100 for one week and €570 for six, plus a €25 registration fee. Prices change each year, so confirm with the provider.",
			},
			{
				q: "What time does the school day end in Cyprus?",
				a: "The Ministry of Education says state pre-primary, primary and special school lessons run from 7:45 to 13:05, Monday to Friday. Optional all-day schools run afternoon programmes until 15:00 or 16:00, from October to May.",
			},
			{
				q: "How much is Limassol's Open School?",
				a: "For 2025-2026 the municipality lists €60 a year for 1-hour courses and €70 for 1.5-hour courses, with €10 off each further child in a family. Check the page for the new year's fees.",
			},
		],
	},	{
		slug: "nurseries-pre-school-cyprus",
		datePublished: "2026-12-12",
		dateModified: "2026-12-12",
		lastChecked: "2026-12-12",
		sources: [
			{
				label: "Ministry of Education, Department of Primary Education: Pre-primary education, enrolment",
				url: "https://moec.gov.cy/dde/en/preprimary_enrolment.html",
			},
			{
				label: "Ministry of Education: Starting age for compulsory education",
				url: "https://moec.gov.cy/dde/en/starting-age-for-compulsory-education.html",
			},
			{
				label: "Ministry of Education: Pre-primary registrations, ages 4 to 5",
				url: "https://moec.gov.cy/dde/en/infoserv_preprimary_registrations_ages_4_5.html",
			},
			{
				label: "Ministry of Education: Pre-primary registrations, ages 3 to 4",
				url: "https://www.moec.gov.cy/dde/en/infoserv_preprimary_registrations_ages_3_4.html",
			},
			{
				label: "Ministry of Education: Private pre-primary schools",
				url: "https://www.moec.gov.cy/dde/en/private_preprimary.html",
			},
			{
				label: "Ministry of Education: fees of private kindergartens, 2026-2027 (PDF, in Greek)",
				url: "https://sch.cy/mc/698/didaktra_idiotikon_nipiagogeion_2026_2027.pdf",
			},
			{
				label: "Ministry of Education: start and end of the school year, lesson hours",
				url: "https://www.moec.gov.cy/dde/en/school_year.html",
			},
			{
				label: "Business in Cyprus: Day-Care Centre for Pre-School Children (Social Welfare Services)",
				url: "https://www.businessincyprus.gov.cy/?p=1670",
			},
			{
				label: "Business in Cyprus: Childminder",
				url: "https://www.businessincyprus.gov.cy/business-sectors/childminder/",
			},
			{
				label: "Politis, 7 September 2026: Applications open for childcare and preschool fee subsidies (news report)",
				url: "https://en.politis.com.cy/news/education/1031077/applications-open-for-childcare-and-preschool-fee-subsidies",
			},
			{
				label: "Cyprus Mail, 7 September 2026: Applications open for nursery subsidies (news report)",
				url: "https://cyprus-mail.com/2026/09/07/applications-open-for-nursery-subsidies",
			},
			{
				label: "Golden Oak Private School: Tuition fees 2026-2027 (PDF)",
				url: "https://goldenoakcyprus.com/wp-content/uploads/2026/07/Tuition-Fees.pdf",
			},
		],
		category: "family",
		title: "Nurseries and Pre-School in Cyprus: Age Rules, Fees and Subsidies",
		description:
			"Nurseries and pre-school in Cyprus: the enrolment age for 2026-2027, free public pre-primary registration, how day nurseries are licensed, 2026-2027 private kindergarten fees and the fee subsidies.",
		sections: [
			{
				heading: "Short Answer",
				body: "Cyprus has two systems for young children. Day nurseries look after babies and toddlers and are registered by the Social Welfare Services. Pre-primary schools, run or approved by the Ministry of Education, take children from age 3, and attendance becomes compulsory at a set age. For 2026-2027 that age is 4 years and 4 months before 1 September 2026, and it falls each year until it reaches 4 years from 2031-2032.\n\nPublic pre-primary schools take all children who live in Cyprus, whatever their nationality. Registration is usually in January for the next school year. Private kindergartens set their own fees. In the Ministry's 2026-2027 list, the monthly examples we quote below run from €230 to €605 a month, mostly for morning hours, plus registration and extras, and some schools charge by the year.\n\nThis guide uses the Ministry of Education's pages and fee list, the government's business portal, and two providers' own websites. We could not read an official page on the 2026-2027 fee subsidies, so that section rests on two news reports and says so.",
			},
			{
				heading: "Pre-Primary School: The Age Rules for 2026-2027",
				body: "The Ministry says pre-primary education is compulsory for all children who live in Cyprus. The starting age is set by school year. A child must attend if they have reached the age below before 1 September of the school year:\n\n2024-2025: 4 years 6 months. 2025-2026: 4 years 5 months. 2026-2027: 4 years 4 months. 2027-2028: 4 years 4 months. 2028-2029: 4 years 3 months. 2029-2030: 4 years 2 months. 2030-2031: 4 years 1 month. 2031-2032 and after: 4 years.\n\nThe Ministry says parents choose between a public and a private pre-primary school. The Ministry's private schools page adds that compulsory-age children must attend a public, community or Ministry-approved private pre-primary school. The page also says parents who break the law are prosecuted.",
			},
			{
				heading: "Registering at a Public Pre-Primary School",
				body: "The Ministry says all children, whatever their country or nationality, who live in Cyprus permanently or temporarily have the right to register at public pre-primary schools. Children of compulsory age register at the school of their educational region. Registration is usually in January each year, with dates announced by the Ministry and the media, and schools confirm places usually within April. The next cycle is for 2027-2028, so expect January 2027. The Ministry pages we read give no 2027 date.\n\nFor compulsory-age children the Ministry lists: the application form (YPAN DDE 11), the child's birth certificate (or, for children born abroad, the Alien Registration Certificate or another official document) and two proof-of-address bills, a refuse bill and a recent electricity bill, or a lease if there is no refuse bill. Copies are accepted only if an official has certified them.\n\nChildren aged 3 up to the compulsory age can also register, but only for places left after compulsory-age children are placed. They use form YPAN DDE 30, and schools confirm usually in the first half of May. To change to a school outside your region, the Ministry says to apply through the District Education Office in January, on form YPAN DDE 33.\n\nThe Ministry says parents pay the transport cost. The pages we read do not say whether public pre-primary tuition is free, so ask the school. State pre-primary lessons run from 7:45 to 13:05, Monday to Friday, according to the Ministry's school-year page.",
			},
			{
				heading: "Day Nurseries: How They Are Licensed",
				body: "A day nursery for pre-school children must hold a Registration Certificate from the Director of Social Welfare Services, in the Deputy Ministry of Social Welfare. The government's business portal says authorised officers of the Director inspect the premises, and may enter at any reasonable time to inspect the premises, the children, welfare arrangements and records. The certificate does not need renewing while the centre follows the law.\n\nThe portal sets staff ratios: one child day-carer for every 6 infants up to 2 years old, 16 children aged 2 or older, 24 children aged 3 or older and 28 children aged 4 or older. The centre's manager must hold a higher-education certificate or diploma in infant care, child care, social work, psychology or pedagogy.\n\nChildminders are registered with the same service. The portal says a childminder may look after up to three infants (up to two years old) or six children aged two to six.\n\nThe pages we read do not publish a list of registered nurseries. To check one, ask the nursery for its registration certificate or contact Social Welfare Services (central office: 63 Prodromou, Nicosia, +357 22406701). The portal's page is dated December 2023, so ask the office whether the rules have changed.",
			},
			{
				heading: "Private Kindergartens: 2026-2027 Fees From the Ministry's List",
				body: "The Ministry publishes fees for private kindergartens each year. The 2026-2027 list says its amounts are for attendance closest to the hours of compulsory attendance in public pre-primary education, which means until midday, and that other hours cost different amounts, so ask the school. Each entry has its own registration fee and extras.\n\nSome examples from the list, all for 2026-2027. In Nicosia district: Aladdin Nursery School €295 a month with lunch and an afternoon snack included, plus €50 for registration and insurance; Baby Bear €260 a month plus €60 a month for meals; Giraffe Private Nursery School €605 a month, to 15:00. In Limassol district: Johanna Demetriou English-Greek Nursery School €310 a month plus €100 registration; Baby Bugs €400 a month plus €50 registration; Busy Bees Private Kindergarten €500 a month plus €150 registration, €100 for books and stationery and €100 a year for uniforms. In Larnaca district: Ak Agkalia-Zo €230 a month plus €30 registration. In Paphos district: Chara's World €240 a month, rising to €260, €280, €300 and €320 if the child stays until 14:00, 15:00, 16:00 or 17:00, plus €30 a year for registration and insurance; American Early Years Private School of Paphos €335 a month plus €100 a year for registration, books and insurance.\n\nMany international and English-medium schools charge by the year instead. The list shows, for example, The Private English Nursery School (Grammar Limassol) at €5,450 a year plus €180 registration.\n\nThe list is a Ministry document in Greek, and it changes every year. Ask each school for current fees.",
			},
			{
				heading: "An English-Medium Example With Full-Day Fees",
				body: "Golden Oak Private School in Agios Athanasios, Limassol, says on its website that it is licensed by the Ministry of Education and teaches in English. Its 2026-2027 fee sheet lists Kindergarten at €6,050 a year and Pre-School (ages 4 and 5) at €6,600 a year, paid in three termly instalments, plus a €600 registration fee (€500 for re-registration) and a deposit equal to one month's tuition. It lists a 3% sibling discount. Kindergarten and pre-school run 07:30 to 16:30, Monday to Friday, from September to July, with paid care until 17:30, an optional hot lunch and, from age 4, school bus transport. The school says it takes children aged 3 to 6. Its fee sheet says all registration and tuition fees are non-refundable.\n\nThe English Nursery School in Strovolos, Nicosia, says on its site that it is approved by the Ministry of Education, teaches in English and welcomes children from babies to pre-school age. It publishes no fees and no hours, so contact it directly: +357 22428879.\n\nThese two are examples, not a recommendation. Compare any school against the Ministry's list and visit before you pay a deposit.",
			},
			{
				heading: "Fee Subsidies for 2026-2027",
				body: "We could not open an official government page on the 2026-2027 fee subsidies. What follows comes from Politis and the Cyprus Mail, both dated 7 September 2026, so confirm each point with the Deputy Ministry of Social Welfare or on gov.cy.\n\nFor children aged 4 or older on 31 August 2026 (born between 1 May and 31 August 2022), both reports say the state covers 100% of fees up to a cap of €130 a month at a community kindergarten or €200 a month at a private one. The two reports word the split differently, one saying community and private, the other public and private. Politis says the scheme was approved by the Council of Ministers on 19 May 2026 and covers the 2026-2027 school year.\n\nFor children under 4, both reports describe a subsidy of up to 80% of monthly fees for parents who receive Child Benefit in 2026. Politis says parents must reapply, even if they were in the scheme before.\n\nApplications go online through gov.cy or wbas.dmsw.gov.cy, one per child, after the child has a place. Politis says families that applied by 30 September 2026 would be paid from 1 September, and later applicants from the month they applied. Cyprus Mail says payment is monthly and that in June 2027 nurseries must confirm attendance, and parents may have to repay subsidies. Nothing in the reports says what a family without Child Benefit gets, so ask the Social Welfare Services.",
			},
			{
				heading: "What to Ask Before You Enrol",
				body: "Ask which body registered or approved the school: Social Welfare Services for a day nursery, the Ministry of Education for a kindergarten. Ask to see the registration certificate or the approval.\n\nAsk for the hours your fee covers. The Ministry's list quotes morning fees, and Chara's World shows how a fee rises for each extra hour. Ask whether lunch, snacks, books, uniforms, trips and activities are included, since the list shows these as separate charges. Ask whether the school is open in July and August: Golden Oak's fee sheet says kindergarten runs September to July and offers a summer school in August.\n\nAsk the refund policy before you pay a deposit, and whether the school takes part in the fee subsidy scheme. If your child turns the compulsory age this year, register at your public school in January, or check that a private school is Ministry-approved.",
			},
		],
		faqs: [
			{
				q: "What age does pre-primary school start in Cyprus?",
				a: "Attendance is compulsory if the child is 4 years and 4 months old before 1 September 2026, for the 2026-2027 school year. The Ministry of Education's age falls each year, to 4 years from 2031-2032. Children from age 3 can register for places left over after compulsory-age children.",
			},
			{
				q: "Can foreign children go to a public pre-primary school in Cyprus?",
				a: "Yes. The Ministry of Education says all children, whatever their country or nationality, who live in Cyprus permanently or temporarily have the right to register at public pre-primary schools. You need the child's birth certificate (or an Alien Registration Certificate for children born abroad) and two proof-of-address bills.",
			},
			{
				q: "When do I register for pre-primary school in Cyprus?",
				a: "The Ministry says registration for children of compulsory age is usually in January for the next school year, with dates announced by the Ministry and the media. Schools confirm places usually within April. The next cycle is for 2027-2028.",
			},
			{
				q: "How much does a private nursery cost in Cyprus?",
				a: "In the Ministry of Education's 2026-2027 list, the monthly examples we quote run from €230 to €605, mostly for morning hours, plus a registration fee and extras, such as €60 a month for meals at Baby Bear. Some English-medium schools charge by the year, for example Golden Oak's €6,050 for Kindergarten, which covers 07:30 to 16:30.",
			},
			{
				q: "How do I check a nursery in Cyprus is licensed?",
				a: "Day nurseries need a Registration Certificate from the Director of Social Welfare Services, and kindergartens need Ministry of Education approval. Ask the nursery for the certificate or approval, or contact Social Welfare Services on +357 22406701.",
			},
			{
				q: "Is there help paying for a nursery in Cyprus?",
				a: "Politis and the Cyprus Mail reported on 7 September 2026 that for 2026-2027 the state covers 100% of fees up to €130 or €200 a month for children aged 4 or older, and up to 80% for children under 4 whose parents get Child Benefit. We could not read an official page, so confirm with the Social Welfare Services or on gov.cy.",
			},
		],
	},
	{
		slug: "moving-to-cyprus-checklist",
		datePublished: "2026-12-12",
		dateModified: "2026-12-12",
		lastChecked: "2026-12-12",
		sources: [
			{
				label: "Migration Department: Registration of EU citizens (MEU1)",
				url: "https://www.gov.cy/mip-md/en/documents/e-u-e-e-a-citizens-and-family-members-2/e-u-e-e-a-citizens-family-member/registration-of-e-u-citizens-and-members-of-their-families-who-are-also-e-u-e-e-a-citizens-meu1/",
			},
			{
				label: "Migration Department: Digital nomads and family members",
				url: "https://www.gov.cy/mip-md/en/documents/digital-nomads-and-family-members/",
			},
			{
				label: "Migration Department (gov.cy)",
				url: "https://www.gov.cy/mip-md/en/",
			},
		],
		category: "immigration",
		title: "Moving to Cyprus Checklist: What to Do Before You Leave",
		description:
			"A moving to Cyprus checklist for the months before you leave: choose a residency route, gather and translate documents, plan schools, pets, a car and money, with links to the full guide for each step.",
		sections: [
			{
				heading: "Short Answer",
				body: "Start six to twelve months before you move. First choose your residency route and a city. Then collect and translate your documents, plan schools, pets, a car and your bank, and tell your home tax office. Do the paperwork that only works from your home country before you fly.\n\nThis page is the before-you-leave list. Once you land, use the [first-month checklist](/guides/arrival-checklist/). You can also tick items off in the [Relocation Progress Tracker](/tools/relocation-checklist/). Each step below links to the full guide, so the details stay in one place.",
			},
			{
				heading: "6 to 12 Months Out: Choose Your Route and Your City",
				body: "Work out how you will be allowed to live in Cyprus before anything else, because every later step depends on it.\n\n- **EU, EEA or Swiss citizen:** you need no visa. You can stay up to three months with a valid ID card or passport. For a longer stay you register with the Migration Department, covered below.\n- **Non-EU citizen:** your route depends on your situation. The [residency visas guide](/guides/residency-and-visas/) compares them. The [Visa Pathway Finder](/tools/visa-pathway-finder/) narrows them down. The [digital nomad visa guide](/guides/digital-nomad-visa-guide/) covers remote workers: the Migration Department's page asks for €3,500 a month net, and the permit is issued for one year and can be renewed for up to two more.\n- **Family coming with you:** read the [family reunification guide](/guides/family-reunification-guide/) before you book anything.\n- **UK passport holders:** Cyprus is outside Schengen and keeps its own 90 days in 180 allowance for UK nationals. The [Schengen guide](/guides/cyprus-schengen-guide/) explains how it works.\n\nThen choose where to live. The [best places to live guide](/guides/best-areas-to-live-cyprus/) compares the cities. The [City Comparison tool](/tools/city-comparison/) lets you set them side by side. The first-month checklist suggests visiting at least twice, once in low season (November to February) and once in July or August. Set a budget with the [cost of living guide](/guides/cost-of-living/) and the [Relocation Cost Estimator](/tools/relocation-cost-calculator/). If you are coming from the UK, Germany or Israel there is a dedicated guide for each: [UK](/guides/moving-to-cyprus-from-uk/), [Germany](/guides/moving-to-cyprus-from-germany/), [Israel](/guides/moving-to-cyprus-from-israel/).",
			},
			{
				heading: "3 to 6 Months Out: Documents You Can Only Get at Home",
				body: "Start the documents that need your home country's offices, because they are slow and Cyprus will not wait for them.\n\n- **Passport and ID:** you need a valid passport or ID card for the MEU1 application, so check the expiry dates now.\n- **Civil documents:** birth and marriage certificates usually need an apostille from your home country, and a certified Greek translation. The [yellow slip guide](/guides/yellow-slip-meu1-guide/) explains that this can add weeks.\n- **Official translations:** the Migration Department's MEU1 page says supporting documents must be officially translated and duly certified. Ask the office for its current list of supporting documents before you pay for translations.\n- **Criminal record check and bank statements:** the [first-month checklist](/guides/arrival-checklist/) suggests collecting a criminal records check from your home country and 12 months of bank statements. A bank or a permit route may ask for them.\n- **Health insurance:** EU citizens who register for a stay of more than three months need either work or sufficient resources, and comprehensive sickness insurance cover in Cyprus, according to the Migration Department's MEU1 page. Sort the cover before you register. The [healthcare guide](/guides/healthcare-in-cyprus/) explains how GeSY fits in once you are resident.",
			},
			{
				heading: "Registering as an EU Citizen: The Deadline to Know Before You Fly",
				body: "The Migration Department says EU, EEA and Swiss citizens may stay up to three months with a valid ID card or passport, with no other formalities. For a longer stay you apply for a Registration Certificate (MEU1) within four months of entering Cyprus.\n\nThe fee is €20. The Department says it decides within one month at the latest, once the application is complete. Not applying can bring a financial penalty of up to €2,500. The certificate is the document banks, landlords and GeSY often ask for. Plan your first appointment around the four-month date, and read the [yellow slip guide](/guides/yellow-slip-meu1-guide/) for the document list and the steps.",
			},
			{
				heading: "Money: Bank, Tax and a Cash Float",
				body: "Two money jobs need to start at home.\n\n**Bank account.** The [banking guide](/guides/banking-in-cyprus/) says opening a Cyprus account usually takes longer than people expect, because banks run anti-money-laundering checks first. Ask the bank for its account-opening questionnaire and list of documents before your first appointment, and apply to more than one bank if you hold a non-EU passport or have a complex source of funds. Revolut or Wise can cover everyday spending while the application runs, but they are not a Cypriot bank account.\n\n**Tax.** Cyprus has two tests for tax residency, the 183-day rule and the 60-day rule. Read the [expat tax guide](/guides/taxes-for-expats/) before you choose your move date, because the number of days you spend in each country decides the result. Speak to a Cyprus tax adviser and tell your home tax office when you leave. The arrival checklist adds that your exit from your current country's tax system needs planning, not improvising.\n\nKeep a cash float for the first weeks: the first-month checklist lists set-up costs such as a car, furniture and deposits.",
			},
			{
				heading: "If You Are Moving With Children",
				body: "Start early. The [first-month checklist](/guides/arrival-checklist/) says admissions for the top international schools open 9 to 12 months ahead, and the [schools guide](/guides/schools-in-cyprus/) puts the wait for senior-year places at Heritage in Limassol at 6 to 12 months. The schools guide also compares public and international schools, curricula and fees.\n\nFor public school and for the child's permit, read the [child registration guide](/guides/child-registration-guide/). It says to check the Ministry of Education's enrolment page for the current documents, including whether foreign birth certificates or school records need an apostille or translation. For children under school age, see the [nurseries and pre-school guide](/guides/nurseries-pre-school-cyprus/).",
			},
			{
				heading: "If You Are Bringing a Pet or a Car",
				body: "**Pets.** The rules depend on where your pet is coming from, and some routes need blood tests and waiting periods that run for weeks, so the [pets guide](/guides/moving-to-cyprus-with-pets/) has a timeline you can plan backwards from. Look at it before you book your travel date.\n\n**Car.** The [car import guide](/guides/car-import-registration/) covers customs duty, registration tax and the KTEO roadworthiness test, and gives its verdict that importing a car from outside the EU is rarely worth it unless the car is less than three years old and holds its value. Read it before you ship anything.\n\n**Driving licence.** An EU licence stays valid in Cyprus with no exchange. Other licences may need an exchange or a test: the [driving licence guide](/guides/driving-licence-conversion/) lists the routes. Check yours before you leave, so you know whether to keep your home licence valid.",
			},
			{
				heading: "Your Home: Where to Stay on Arrival",
				body: "The [rental transition guide](/guides/rental-transition-guide/) covers moving from a short stay to a long-term rental, and the [Long-Term Rentals](/sections/long-term-rentals/) section lists places to rent. The first-month checklist suggests arranging temporary accommodation if your home is not ready.\n\nThe address you give early on matters, because several later steps send documents to it. The [first-month checklist](/guides/arrival-checklist/) explains why, and the [utilities guide](/guides/utilities-setup-guide/) covers electricity, water and internet once you have a home.",
			},
			{
				heading: "The Last Month Before You Fly",
				body: "- Check that your passport, ID card and every document you gathered are in your hand luggage, not in a shipped box.\n- Keep originals and copies of your civil documents, translations and bank statements together.\n- Arrange cover for your first days: short-stay accommodation, travel and health insurance.\n- Tell your home tax office, bank and pension provider your move date and your new address once you have one.\n- Get a Cyprus mobile number soon after you land. The [GeSY guide](/guides/gesy-registration-guide/) says you need an email address and a Cyprus mobile number to create the account.\n- Book your MEU1 appointment or check how your office takes applications, and note your four-month date.\n\nWhen you land, move on to the [first-month checklist](/guides/arrival-checklist/): SIM card, bank account, registration, GeSY, utilities and the first 90 days.",
			},
		],
		faqs: [
			{
				q: "How early should I start preparing to move to Cyprus?",
				a: "Six to twelve months before you move is a sensible start. International school places can open 9 to 12 months ahead, and documents that need an apostille and a Greek translation can take weeks. Pet import routes with blood tests need even more lead time.",
			},
			{
				q: "Do EU citizens need a visa to move to Cyprus?",
				a: "No. The Migration Department says EU, EEA and Swiss citizens can stay up to three months with a valid ID card or passport. For a longer stay you apply for a Registration Certificate (MEU1) within four months of entering Cyprus. The fee is €20.",
			},
			{
				q: "What happens if I miss the MEU1 deadline?",
				a: "The Migration Department says not applying can bring a financial penalty of up to €2,500. Banks, landlords and GeSY can also ask for the certificate. See the yellow slip guide for the steps.",
			},
			{
				q: "Which documents should I get before I leave home?",
				a: "Valid passports and ID, apostilled birth and marriage certificates with certified Greek translations, a criminal records check and 12 months of bank statements. The Migration Department says supporting documents for MEU1 must be officially translated and duly certified, so confirm the list with the office.",
			},
			{
				q: "Do I need health insurance before I move to Cyprus?",
				a: "For an EU citizen registering for a stay of more than three months, the Migration Department asks for work or sufficient resources and comprehensive sickness insurance cover in Cyprus. GeSY, the public scheme, covers legal residents once you are registered, so use the healthcare guide to see how the two fit.",
			},
			{
				q: "Can I open a Cyprus bank account before I arrive?",
				a: "Banks set their own rules and can decline an application, so ask each bank what it accepts from abroad. The banking guide advises asking for the account-opening questionnaire in advance and applying to more than one bank if your case is complex.",
			},
		],
	},
];

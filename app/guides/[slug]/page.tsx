import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type ComponentType, Fragment } from "react";
import MortgageCalculatorClient from "@/app/tools/mortgage-calculator/client";
import RentVsBuyPage from "@/app/tools/rent-vs-buy-calculator/client";
import SocialInsuranceCalculatorPage from "@/app/tools/social-insurance-calculator/client";
import TaxSavingsCalculatorClient from "@/app/tools/tax-savings-calculator/client";
import { CityBusesBlock } from "@/components/CityBusesBlock";
import { EmbeddedTool } from "@/components/EmbeddedTool";
import { MetaPixelEvent } from "@/components/MetaPixelEvent";
import { ShareBar } from "@/components/ShareBar";
import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { SectionsForGuide } from "@/components/templates/SectionGuideLinks";
import { StepBar } from "@/components/templates/StepBar";
import { guideSponsorUnit } from "@/components/templates/sponsor-units";
import { Container } from "@/components/ui/Container";
import { InfoCards } from "@/components/ui/InfoCards";
import { RegulationNote } from "@/components/ui/RegulationNote";
import { Section } from "@/components/ui/Section";
import { formatChecked, SourcesNote } from "@/components/ui/SourcesNote";
import { AUTHORS } from "@/lib/authors";
import { CITY_BUSES_ID, CITY_BUSES_TITLE } from "@/lib/city-buses";
import {
	isDocumentLead,
	type KeyFigure,
	pullKeyFigures,
	splitSentences,
} from "@/lib/guide-figures";
import { GUIDE_REDIRECTS } from "@/lib/guide-redirects";
import { GUIDES, type GuideCategory, guideBySlug } from "@/lib/guides";
import { guideSteps } from "@/lib/index-blocks";
import { SECTIONS_INDEX } from "@/lib/sections-index";
import { TOOLS } from "@/lib/tools-index";
import { getTopicForGuide, topicCrumb } from "@/lib/topic-map";

const SITE_URL = "https://realcy.app";

const toId = (h: string) =>
	h
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");

/**
 * Turns in-prose /guides|tools|sections/{slug} paths into real clickable
 * links (plus [text](/moving-to-cyprus/) hub links), keeping the surrounding text.
 */
const BODY_LINK_RE =
	/(\[[^\]]+\]\(\/(?:(?:guides|tools|sections)\/[a-z0-9-]+|moving-to-cyprus)\/?\)|\/(?:guides|tools|sections)\/[a-z0-9-]+\/?)/g;
const MD_LINK_RE = /^\[([^\]]+)\]\((\/[^)]+)\)$/;
/** Readable link text for a bare in-prose path: the page's own title. */
function pathLabel(path: string): string {
	const [, kind, slug] = path.split("/");
	const href = `/${kind}/${slug}/`;
	const title =
		kind === "guides"
			? guideBySlug(slug)?.title
			: kind === "tools"
				? TOOLS.find((t) => t.href === href)?.title
				: SECTIONS_INDEX.find((x) => x.slug === slug)?.name;
	return title ?? path;
}
function renderLinks(text: string) {
	return text.split(BODY_LINK_RE).map((part, i) => {
		if (i % 2 === 1) {
			// Supports [anchor text](/guides/slug/) as well as bare /guides/slug/ paths.
			const md = MD_LINK_RE.exec(part);
			const path = md ? md[2] : part;
			const label = md ? md[1] : pathLabel(part);
			const href = path.endsWith("/") ? path : `${path}/`;
			return (
				<Link
					// biome-ignore lint/suspicious/noArrayIndexKey: split output is positional
					key={i}
					href={href}
					className="text-primary font-medium underline underline-offset-2 hover:text-primary-hover"
				>
					{label}
				</Link>
			);
		}
		return part;
	});
}

/** Inline markup: **bold** plus the in-prose links above. */
function renderBody(text: string) {
	return text.split(/\*\*([^*]+)\*\*/).map((part, i) =>
		i % 2 === 1 ? (
			// biome-ignore lint/suspicious/noArrayIndexKey: split output is positional
			<strong key={i}>{renderLinks(part)}</strong>
		) : (
			// biome-ignore lint/suspicious/noArrayIndexKey: split output is positional
			<Fragment key={i}>{renderLinks(part)}</Fragment>
		),
	);
}

type BodyBlock =
	| { kind: "p"; text: string }
	| { kind: "ul" | "ol"; items: string[] };

const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

/** Splits on a separator only outside (brackets) and [link text]. */
function splitTopLevel(text: string, sep: string): string[] {
	const out: string[] = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const c = text[i];
		if (c === "(" || c === "[") depth++;
		else if ((c === ")" || c === "]") && depth > 0) depth--;
		else if (depth === 0 && text.startsWith(sep, i)) {
			out.push(text.slice(start, i).trim());
			start = i + sep.length;
		}
	}
	out.push(text.slice(start).trim());
	return out;
}

/**
 * "Bring: a passport, two photos, a form, and the fee." as a lead plus list
 * items, when the part after the colon is a run of short comma or semicolon
 * separated items. Null when the sentence is ordinary prose.
 */
function colonList(sentence: string): { lead: string; items: string[] } | null {
	const m = /^([^:]{3,200}?):\s+(.+)$/.exec(sentence);
	if (!m || /https?$/.test(m[1])) return null;
	const rest = m[2].replace(/[.;]$/, "");
	let items = splitTopLevel(rest, "; ");
	if (items.length < 3) {
		items = splitTopLevel(rest, ", ");
		const last = items[items.length - 1] ?? "";
		if (items.length < 4 || !/^(and|or|plus) /.test(last)) return null;
	}
	items = items.map((t) => t.replace(/^(and|or) /, "").trim());
	// Every item a short phrase, none a clause hanging off the one before.
	const bare = (t: string) => t.replace(/\([^)]*\)/g, "");
	if (
		items.some(
			(t) =>
				!t ||
				words(bare(t)) > 10 ||
				/^(\u2014|-|(including|such as|which|who|where|when|then|ideally|once|explicitly|plus|in|to|from|with)\b)/.test(
					t,
				),
		) ||
		// "Cypriot Greek retains ..., has ..." is a sentence, not a list.
		/^[A-Z]\S* .*\b(is|are|has|have|retains)\b/.test(items[0]) ||
		// A last item far longer than the rest carries on as a sentence.
		words(bare(items[items.length - 1])) >
			2 * Math.max(...items.slice(0, -1).map((t) => words(bare(t)))) + 2
	) {
		return null;
	}
	return { lead: `${m[1]}:`, items };
}

/** Inline "1) ... 2) ... 3) ..." runs, with any lead-in and closing prose. */
function inlineNumbered(
	text: string,
): { lead: string; items: string[]; rest: string } | null {
	const starts: number[] = [];
	let from = 0;
	for (let n = 1; ; n++) {
		const re = new RegExp(`(^|\\s)${n}\\)\\s`, "g");
		re.lastIndex = from;
		const m = re.exec(text);
		if (!m) break;
		const at = m.index + m[1].length;
		starts.push(at);
		from = at + String(n).length + 2;
	}
	if (starts.length < 3) return null;
	const items = starts.map((at, k) =>
		text
			.slice(at, starts[k + 1] ?? text.length)
			.replace(/^\d+\)\s*/, "")
			.trim(),
	);
	// The last item ends at its first sentence; what follows is closing prose.
	const [lastItem, ...after] = splitSentences(items[items.length - 1]);
	items[items.length - 1] = lastItem;
	return {
		lead: text.slice(0, starts[0]).trim(),
		items,
		rest: after.join(" "),
	};
}

/** Prose split into paragraphs of about 40 to 90 words at sentence ends. */
function chunkProse(text: string): BodyBlock[] {
	if (words(text) <= 90) return text ? [{ kind: "p", text }] : [];
	const out: BodyBlock[] = [];
	let buf: string[] = [];
	const sentences = splitSentences(text);
	sentences.forEach((s, k) => {
		buf.push(s);
		const left = sentences.slice(k + 1).join(" ");
		if (words(buf.join(" ")) >= 55 && words(left) >= 30) {
			out.push({ kind: "p", text: buf.join(" ") });
			buf = [];
		}
	});
	if (buf.length) out.push({ kind: "p", text: buf.join(" ") });
	return out;
}

function proseBlocks(text: string, numbered = true): BodyBlock[] {
	const t = text.trim();
	if (!t) return [];
	const num = numbered ? inlineNumbered(t) : null;
	if (num) {
		return [
			...proseBlocks(num.lead, false),
			{ kind: "ol", items: num.items },
			...proseBlocks(num.rest, false),
		];
	}
	const out: BodyBlock[] = [];
	let buf: string[] = [];
	for (const s of splitSentences(t)) {
		const list = colonList(s);
		if (!list) {
			buf.push(s);
			continue;
		}
		buf.push(list.lead);
		out.push(...chunkProse(buf.join(" ")));
		out.push({ kind: "ul", items: list.items });
		buf = [];
	}
	out.push(...chunkProse(buf.join(" ")));
	return out;
}

/**
 * Guide body text to blocks: blank lines are paragraph breaks, "- " and
 * "1. " lines are lists, inline lists and long paragraphs are split up.
 */
function bodyBlocks(text: string): BodyBlock[] {
	const out: BodyBlock[] = [];
	for (const line of text.split("\n")) {
		const bullet = /^\s*[-*\u2022]\s+(.*)$/.exec(line);
		const num = /^\s*\d+[.)]\s+(.*)$/.exec(line);
		const kind = bullet ? "ul" : num ? "ol" : null;
		const prev = out[out.length - 1];
		if (kind) {
			const item = (bullet ?? num)?.[1].trim() ?? "";
			if (prev && prev.kind === kind) prev.items.push(item);
			else out.push({ kind, items: [item] });
		} else {
			out.push(...proseBlocks(line));
		}
	}
	return out;
}

const MEASURE = "max-w-[65ch] leading-[1.7]";

function GuideBody({ text }: { text: string }) {
	const blocks = bodyBlocks(text);
	return blocks.map((b, i) => {
		if (b.kind === "p") {
			return (
				// biome-ignore lint/suspicious/noArrayIndexKey: blocks are positional
				<p key={i} className={MEASURE}>
					{renderBody(b.text)}
				</p>
			);
		}
		const prev = blocks[i - 1];
		if (prev?.kind === "p" && isDocumentLead(prev.text)) {
			// A list of documents to have ready: a checklist.
			return (
				// biome-ignore lint/suspicious/noArrayIndexKey: blocks are positional
				<ul key={i} className={`rc-checklist ${MEASURE}`}>
					{b.items.map((item, k) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: items are positional
						<li key={k}>
							<span aria-hidden="true" className="rc-checkbox" />
							<span>{renderBody(item)}</span>
						</li>
					))}
				</ul>
			);
		}
		const List = b.kind;
		return (
			// biome-ignore lint/suspicious/noArrayIndexKey: blocks are positional
			<List key={i} className={MEASURE}>
				{b.items.map((item, k) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: items are positional
					<li key={k}>{renderBody(item)}</li>
				))}
			</List>
		);
	});
}

/** The section's key figures, pulled out of its prose, as a straight-answer block. */
function KeyFigures({ items }: { items: KeyFigure[] }) {
	return (
		<aside aria-label="Key figures" className="rc-figures">
			<p className="rc-figures-label">Key figures</p>
			<ul>
				{items.map((f) => (
					<li key={f.text}>
						<span className="rc-figures-num">{f.figure}</span>
						<span className="rc-figures-text">{renderBody(f.text)}</span>
					</li>
				))}
			</ul>
		</aside>
	);
}

// Which interactive calculator to embed mid-guide, by slug (override) then category.
type EmbedKey = "tax" | "rentbuy" | "social" | "mortgage";

const GUIDE_EMBEDS: Record<
	EmbedKey,
	{
		title: string;
		subtitle: string;
		href: string;
		Comp: ComponentType<{ embedded?: boolean }>;
	}
> = {
	tax: {
		title: "Estimate your Cyprus tax saving",
		subtitle:
			"Compare your current country's tax burden against Cyprus Non-Dom. Live, no sign-up.",
		href: "/tools/tax-savings-calculator/",
		Comp: TaxSavingsCalculatorClient,
	},
	rentbuy: {
		title: "Should you rent or buy in Cyprus?",
		subtitle:
			"Compare the true long-run cost of renting versus buying over your time horizon.",
		href: "/tools/rent-vs-buy-calculator/",
		Comp: RentVsBuyPage,
	},
	social: {
		title: "What will you actually take home?",
		subtitle:
			"Calculate your Social Insurance and GeSY deductions on any Cyprus salary.",
		href: "/tools/social-insurance-calculator/",
		Comp: SocialInsuranceCalculatorPage,
	},
	mortgage: {
		title: "Estimate your Cyprus mortgage",
		subtitle:
			"Monthly repayment, total interest and amortisation for a Cyprus purchase.",
		href: "/tools/mortgage-calculator/",
		Comp: MortgageCalculatorClient,
	},
};

const EMBED_BY_SLUG: Record<string, EmbedKey> = {
	"cyprus-mortgage-foreigners": "mortgage",
};

const EMBED_BY_CATEGORY: Partial<Record<GuideCategory, EmbedKey>> = {
	tax: "tax",
	property: "rentbuy",
	business: "social",
};

// Structured blocks rendered after a given section (0-based) of one guide,
// with a matching table-of-contents entry.
const GUIDE_BLOCKS: Record<
	string,
	{ after: number; id: string; label: string; Comp: ComponentType }
> = {
	"getting-around-cyprus-no-car": {
		after: 3,
		id: CITY_BUSES_ID,
		label: CITY_BUSES_TITLE,
		Comp: CityBusesBlock,
	},
};

export function generateStaticParams() {
	return [
		...GUIDES.map((g) => ({ slug: g.slug })),
		...Object.keys(GUIDE_REDIRECTS).map((slug) => ({ slug })),
	];
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const redirectTarget = GUIDE_REDIRECTS[slug];
	if (redirectTarget) {
		return {
			title: "Redirecting…",
			alternates: { canonical: `/guides/${redirectTarget}/` },
			robots: { index: false, follow: true },
		};
	}
	const g = guideBySlug(slug);
	if (!g) return {};
	// The painted hero (when set) is the share image; else the legacy heroImage.
	return {
		title: g.title,
		description: g.description,
		alternates: { canonical: `/guides/${g.slug}/` },
		openGraph: {
			title: g.title,
			description: g.description,
			url: `${SITE_URL}/guides/${g.slug}/`,
			type: "article",
			images: [
				{
					url: `${SITE_URL}/og/guides/${g.slug}.png`,
					width: 1200,
					height: 630,
					alt: g.title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: g.title,
			description: g.description,
			images: [`${SITE_URL}/og/guides/${g.slug}.png`],
		},
	};
}

export default async function GuidePage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const redirectTarget = GUIDE_REDIRECTS[slug];
	if (redirectTarget) {
		const url = `/guides/${redirectTarget}/`;
		return (
			<main id="main">
				<Container width="reading" className="py-16 text-center">
					<meta httpEquiv="refresh" content={`0; url=${url}`} />
					<script
						// biome-ignore lint/security/noDangerouslySetInnerHtml: static-export redirect
						dangerouslySetInnerHTML={{
							__html: `location.replace(${JSON.stringify(url)});`,
						}}
					/>
					<p className="text-muted">
						This guide has moved.{" "}
						<Link
							href={url}
							className="text-primary font-medium underline underline-offset-2 hover:text-primary-hover"
						>
							Continue to the current guide
						</Link>
					</p>
				</Container>
			</main>
		);
	}
	const g = guideBySlug(slug);
	if (!g) notFound();

	const embedKey = EMBED_BY_SLUG[g.slug] ?? EMBED_BY_CATEGORY[g.category];
	const embed = embedKey ? GUIDE_EMBEDS[embedKey] : null;
	const EmbedComp = embed?.Comp;
	const canonicalUrl = `${SITE_URL}/guides/${g.slug}/`;
	const author = AUTHORS.team;
	const readingMinutes = Math.max(
		1,
		Math.round(
			g.sections.reduce((n, s) => n + s.body.split(/\s+/).length, 0) / 200,
		),
	);

	const articleJsonLd = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: g.title,
		description: g.description,
		author: { "@type": "Organization", name: "RealCy.app", url: SITE_URL },
		publisher: {
			"@type": "Organization",
			name: "RealCy.app",
			logo: {
				"@type": "ImageObject",
				url: `${SITE_URL}/apple-touch-icon.png`,
				width: 180,
				height: 180,
			},
		},
		datePublished: g.datePublished,
		dateModified: g.dateModified,
		...((g.image || g.heroImage) && {
			image: `${SITE_URL}${g.image?.src ?? g.heroImage}`,
		}),
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": `${SITE_URL}/guides/${g.slug}/`,
		},
	};
	const faqJsonLd =
		g.faqs && g.faqs.length > 0
			? {
					"@context": "https://schema.org",
					"@type": "FAQPage",
					mainEntity: g.faqs.map((f) => ({
						"@type": "Question",
						name: f.q,
						acceptedAnswer: { "@type": "Answer", text: f.a },
					})),
				}
			: null;

	const lastReviewed = new Date(
		`${g.dateModified}T00:00:00Z`,
	).toLocaleDateString("en-GB", {
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
	const block = GUIDE_BLOCKS[g.slug];
	const BlockComp = block?.Comp;
	const toc =
		g.sections.length > 2
			? g.sections.flatMap((s, i) => [
					{ id: toId(s.heading), label: s.heading },
					...(block && i === block.after
						? [{ id: block.id, label: block.label }]
						: []),
				])
			: undefined;
	const topic = getTopicForGuide(g.slug);
	const sequence = guideSteps(`/guides/${g.slug}/`);

	return (
		<ArticleTemplate
			pagefindType="guide"
			sponsor={guideSponsorUnit(g.slug)}
			steps={
				<StepBar
					steps={sequence.steps}
					current={`/guides/${g.slug}/`}
					label={sequence.label}
				/>
			}
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("guide", g.slug),
					{ label: g.title },
				],
				eyebrow: topic.name,
				title: g.title,
				intro: g.description,
				meta: (
					<>
						By <span className="font-semibold text-ink">{author.name}</span>
						{" · "}
						{author.role}
						{" · "}
						{g.lastChecked
							? `Last checked ${formatChecked(g.lastChecked)}`
							: `Last reviewed ${lastReviewed}`}
						{" · "}
						{readingMinutes} min read
					</>
				),
			}}
			hero={
				g.image
					? {
							src: g.image.src,
							srcSmall: g.image.srcSmall,
							width: g.image.width,
							height: g.image.height,
							alt: g.image.alt ?? "",
						}
					: g.heroImage
						? { src: g.heroImage, alt: g.title }
						: undefined
			}
			share={<ShareBar url={canonicalUrl} title={g.title} guideSlug={g.slug} />}
			toc={toc}
			afterBody={
				<>
					{g.faqs && g.faqs.length > 0 ? (
						<Section
							id="faq"
							title="Frequently asked questions"
							className="!mt-12"
						>
							<InfoCards
								items={g.faqs.map((faq) => ({ heading: faq.q, body: faq.a }))}
								columns={1}
							/>
						</Section>
					) : null}
					<SectionsForGuide guide={g.slug} />
					{g.lastChecked && g.sources ? (
						<SourcesNote
							lastChecked={g.lastChecked}
							sources={g.sources}
							className="mt-12"
						/>
					) : null}
				</>
			}
			related={<MoreOnTopic type="guide" slug={g.slug} />}
			legal={
				<>
					This is general information, not legal or tax advice. Cyprus rules
					change frequently, so verify with the relevant Cypriot government
					department and a local advisor before acting.
				</>
			}
		>
			<MetaPixelEvent
				event="ViewContent"
				params={{ content_name: g.title, content_category: "guide" }}
			/>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{
					__html: JSON.stringify([
						articleJsonLd,
						...(faqJsonLd ? [faqJsonLd] : []),
					]),
				}}
			/>
			{g.sections.map((s, i) => (
				<Fragment key={s.heading}>
					<section id={toId(s.heading)}>
						<h2>{s.heading}</h2>
						{(() => {
							const n = s.regulationNote;
							const cut = n ? s.body.indexOf(n.after) : -1;
							if (!n || cut === -1) {
								const pulled = pullKeyFigures(s.body, 3);
								return (
									<>
										{pulled.figures.length > 0 ? (
											<KeyFigures items={pulled.figures} />
										) : null}
										<GuideBody text={pulled.body} />
									</>
								);
							}
							const end = cut + n.after.length;
							const rest = s.body.slice(end).trimStart();
							return (
								<>
									<GuideBody text={s.body.slice(0, end)} />
									<RegulationNote lead={n.lead} source={n.source}>
										{n.text}
									</RegulationNote>
									{rest && <GuideBody text={rest} />}
								</>
							);
						})()}
					</section>
					{BlockComp && i === block.after && <BlockComp />}
					{embed && EmbedComp && i === 1 && (
						<EmbeddedTool
							title={embed.title}
							subtitle={embed.subtitle}
							toolHref={embed.href}
							toolLabel="Open the full calculator"
						>
							<EmbedComp embedded />
						</EmbeddedTool>
					)}
				</Fragment>
			))}
		</ArticleTemplate>
	);
}

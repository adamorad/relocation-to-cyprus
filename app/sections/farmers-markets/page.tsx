import type { Metadata } from "next";
import { DirectoryTemplate } from "@/components/templates/DirectoryTemplate";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { SourcesNote } from "@/components/ui/SourcesNote";
import {
	FARMERS_MARKETS,
	MARKET_FAQ,
	MARKET_TIPS,
} from "@/lib/farmers-markets";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { topicCrumb } from "@/lib/topic-map";
import FarmersMarketsClient from "./client";

const SITE_URL = "https://realcy.app";
const title = "Farmers Markets & Local Produce in Cyprus";
const metaTitle = `Markets Near Me in Cyprus: ${FARMERS_MARKETS.length} Farmers Markets, Days and Hours`;
const description =
	"Find markets near you in Cyprus: days, opening hours and addresses for Nicosia, Limassol, Larnaca, Paphos and Famagusta district. Municipal markets Monday to Saturday, weekly laiki agorai and farmers markets.";

export const metadata: Metadata = {
	title: metaTitle,
	description,
	alternates: { canonical: "/sections/farmers-markets/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title: metaTitle,
		description,
		url: `${SITE_URL}/sections/farmers-markets/`,
		type: "website",
	},
};

export default function FarmersMarketsPage() {
	const faqJsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: MARKET_FAQ.map((f) => ({
			"@type": "Question",
			name: f.question,
			acceptedAnswer: { "@type": "Answer", text: f.answer },
		})),
	};

	return (
		<DirectoryTemplate
			slug="farmers-markets"
			pagefindType="directory"
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("directory", "farmers-markets"),
					{ label: "Farmers Markets" },
				],
				eyebrow: "Food & Dining",
				title: title,
				intro:
					"Markets near you in Cyprus, by city: Nicosia, Limassol, Larnaca, Paphos and Famagusta district, with days, hours and addresses. Municipal covered markets and weekly laiki agorai: the best places to buy directly from local growers. Seasonal produce, fresh halloumi, village honey, and artisan food products at prices that reflect Cyprus's agricultural heritage.",
			}}
			info={[...MARKET_TIPS.map((t) => ({ heading: t.heading, body: t.body }))]}
			infoTitle="Market tips"
			related={
				<>
					<section id="faq" className="mb-12">
						<h2 className="text-2xl font-bold tracking-tight text-ink">
							Markets near me in Cyprus: common questions
						</h2>
						<dl className="mt-5 space-y-5">
							{MARKET_FAQ.map((f) => (
								<div key={f.question}>
									<dt className="font-semibold text-ink">{f.question}</dt>
									<dd className="mt-1 text-muted">{f.answer}</dd>
								</div>
							))}
						</dl>
					</section>
					<SourcesNote
						lastChecked="2026-10-02"
						sources={[
							{
								label: "Larnaka Tourism Board: Larnaca Municipal Market",
								url: "https://larnakaregion.com/en/directory/product/municipal-market",
							},
							{
								label: "Larnaca Salt Lake (Wikipedia)",
								url: "https://en.wikipedia.org/wiki/Larnaca_Salt_Lake",
							},
						]}
					/>
					<div className="mt-12">
						<MoreOnTopic type="directory" slug="farmers-markets" cols={3} />
					</div>
				</>
			}
		>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
			/>
			<FarmersMarketsClient />
		</DirectoryTemplate>
	);
}

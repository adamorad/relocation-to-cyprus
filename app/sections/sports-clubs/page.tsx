import type { Metadata } from "next";
import { DirectoryTemplate } from "@/components/templates/DirectoryTemplate";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { SPORTS_CLUBS, SPORTS_TIPS } from "@/lib/sports-clubs";
import { topicCrumb } from "@/lib/topic-map";
import SportsClubsClient from "./client";

const SITE_URL = "https://realcy.app";
const CLUB_COUNT = SPORTS_CLUBS.length;
const title = `Sporting Clubs in Cyprus: ${CLUB_COUNT} Clubs to Join, by City`;
const description = `${CLUB_COUNT} sporting clubs in Cyprus you can join in Limassol, Paphos, Larnaca and Nicosia: tennis, padel, golf, sailing, rugby and more, with fees and contacts.`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/sections/sports-clubs/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/sections/sports-clubs/`,
		type: "website",
	},
};

export default function SportsClubsPage() {
	const faqJsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: SPORTS_TIPS.map((t) => ({
			"@type": "Question",
			name: t.heading,
			acceptedAnswer: { "@type": "Answer", text: t.body },
		})),
	};

	return (
		<DirectoryTemplate
			slug="sports-clubs"
			pagefindType="directory"
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("directory", "sports-clubs"),
					{ label: "Sports & Recreation Clubs" },
				],
				eyebrow: "Sports & Recreation",
				title: "Sporting Clubs in Cyprus",
				intro: (
					<>
						<strong>Short answer:</strong> we list {CLUB_COUNT} sporting clubs
						in Cyprus you can join in Limassol, Paphos, Larnaca and the capital,
						from tennis, padel and golf to sailing, rugby, cricket and running.
						Pick a city and sport below, then contact the club; fees are
						approximate, so confirm before you join. Looking for professional
						football teams instead? See the{" "}
						<a
							href="https://www.cfa.com.cy/"
							className="underline"
							rel="noopener noreferrer"
							target="_blank"
						>
							Cyprus Football Association
						</a>
						.
					</>
				),
			}}
			info={SPORTS_TIPS.map((t) => ({ heading: t.heading, body: t.body }))}
			infoTitle="Sporting clubs in Cyprus: common questions"
			related={<MoreOnTopic type="directory" slug="sports-clubs" cols={3} />}
		>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
			/>
			<SportsClubsClient />
		</DirectoryTemplate>
	);
}

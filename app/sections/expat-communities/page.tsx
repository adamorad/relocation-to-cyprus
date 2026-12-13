import type { Metadata } from "next";
import Link from "next/link";
import { DirectoryTemplate } from "@/components/templates/DirectoryTemplate";
import { MoreOnTopic } from "@/components/templates/MoreOnTopic";
import { Callout } from "@/components/ui/Callout";
import { COMMUNITY_TIPS } from "@/lib/expat-communities";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { topicCrumb } from "@/lib/topic-map";
import ExpatCommunitiesClient from "./client";

const SITE_URL = "https://realcy.app";
const title = "Expat Community Groups in Cyprus";
const description =
	"Active Facebook groups, WhatsApp communities, and Meetup events by city and nationality.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/sections/expat-communities/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/sections/expat-communities/`,
		type: "website",
	},
};

export default function ExpatCommunitiesPage() {
	const faqJsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: COMMUNITY_TIPS.map((t) => ({
			"@type": "Question",
			name: t.heading,
			acceptedAnswer: { "@type": "Answer", text: t.body },
		})),
	};

	return (
		<DirectoryTemplate
			slug="expat-communities"
			pagefindType="directory"
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					topicCrumb("directory", "expat-communities"),
					{ label: "Expat Community Groups" },
				],
				eyebrow: "Community",
				title: title,
				intro:
					"Facebook groups, WhatsApp chats, Meetup events, clubs and forums for English-speaking expats across Cyprus, organised by city and platform.",
			}}
			info={COMMUNITY_TIPS.map((t) => ({ heading: t.heading, body: t.body }))}
			infoTitle="Good to know"
			related={
				<MoreOnTopic type="directory" slug="expat-communities" cols={3} />
			}
		>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
			/>
			<Callout tone="info" title="Short answer" className="mb-6">
				<p>
					The fastest way to meet people in Cyprus is to join two online groups,
					the main expat group for your city and one for your nationality, then
					go to one in-person club. Weekly options include the
					<a
						href="https://dhekelia-h3.com/"
						className="text-primary-hover underline underline-offset-2 hover:text-ink"
						target="_blank"
						rel="noopener noreferrer"
					>
						Dhekelia Hash
					</a>
					runs near Larnaca, the
					<a
						href="https://cyprus-strollers.org"
						className="text-primary-hover underline underline-offset-2 hover:text-ink"
						target="_blank"
						rel="noopener noreferrer"
					>
						Cyprus Strollers
					</a>
					hiking club and
					<a
						href="https://www.toastmasters.org/Find-a-Club/00001768-00001768"
						className="text-primary-hover underline underline-offset-2 hover:text-ink"
						target="_blank"
						rel="noopener noreferrer"
					>
						Limassol Toastmasters
					</a>
					. All three welcome newcomers.
				</p>
			</Callout>
			<p className="mb-4 text-sm text-ink">
				Also see{" "}
				<Link
					href="/sections/cyprus-influencers/"
					className="text-primary-hover underline underline-offset-2 hover:text-ink"
				>
					Cyprus influencers to follow on Instagram and TikTok
				</Link>
				.
			</p>
			<ExpatCommunitiesClient />
			<Callout tone="info" title="Next step" className="mt-10">
				<p>
					Once you have found your people, find the services they will
					recommend: English-speaking doctors, lawyers, accountants and more in
					our
					<Link
						href="/sections/"
						className="text-primary-hover underline underline-offset-2 hover:text-ink"
					>
						local directories
					</Link>
					.
				</p>
			</Callout>
		</DirectoryTemplate>
	);
}

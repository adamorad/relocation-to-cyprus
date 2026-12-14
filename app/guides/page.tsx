import type { Metadata } from "next";
import { StepStrip } from "@/components/home/StepStrip";
import { HubTemplate } from "@/components/templates/HubTemplate";
import { TopicIndexClient } from "@/components/templates/TopicIndexClient";
import { GUIDES } from "@/lib/guides";
import { GUIDES_START } from "@/lib/index-blocks";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { primaryTopic } from "@/lib/topic-map";

const SITE_URL = "https://realcy.app";
const title = "Guides for living in Cyprus";
const description =
	"Practical Cyprus guides: healthcare, transport, food, everyday admin, plus visas, tax, property and business setup for people planning a move.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/guides/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/guides/`,
		type: "website",
	},
};

export default function GuidesPage() {
	return (
		<HubTemplate
			headerImage={{
				src: "/images/hubs/guides-1600.webp",
				srcSmall: "/images/hubs/guides-800.webp",
				width: 1600,
				height: 1067,
			}}
			header={{
				breadcrumbs: [{ label: "Home", href: "/" }, { label: "Guides" }],
				eyebrow: `${GUIDES.length} guides`,
				title,
				intro: description,
			}}
		>
			<StepStrip
				id={GUIDES_START.id}
				heading={GUIDES_START.heading}
				subtitle={GUIDES_START.subtitle}
				steps={GUIDES_START.items}
				className="mb-12 md:mb-14"
			/>
			<TopicIndexClient
				path="/guides/"
				noun="guides"
				variant="text"
				items={GUIDES.map((g) => ({
					href: `/guides/${g.slug}/`,
					title: g.title,
					description: g.description,
					topic: primaryTopic("guide", g.slug),
				}))}
			/>
		</HubTemplate>
	);
}

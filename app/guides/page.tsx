import type { Metadata } from "next";
import { StepStrip } from "@/components/home/StepStrip";
import {
	GuideIndex,
	type GuideRow,
	guideGroups,
} from "@/components/templates/GuideIndex";
import { HeaderFigures } from "@/components/templates/HeaderFigures";
import { HubTemplate } from "@/components/templates/HubTemplate";
import { GUIDES } from "@/lib/guides";
import { GUIDES_START, HUB_START_LINKS, stepTag } from "@/lib/index-blocks";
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

const ROWS: GuideRow[] = GUIDES.map((g) => ({
	href: `/guides/${g.slug}/`,
	title: g.title,
	topic: primaryTopic("guide", g.slug),
	tag: stepTag(`/guides/${g.slug}/`),
}));
const GROUPS = guideGroups(ROWS);
const MOST = Math.max(...GROUPS.map((g) => g.rows.length));

export default function GuidesPage() {
	return (
		<HubTemplate
			links={HUB_START_LINKS.guides}
			figures={
				<HeaderFigures
					title="Guides by topic"
					layout="bars"
					figures={GROUPS.map((g) => ({
						value: String(g.rows.length),
						label: g.short,
						href: `#topic-${g.slug}`,
						share: g.rows.length / MOST,
					}))}
				/>
			}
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
			<GuideIndex rows={ROWS} />
		</HubTemplate>
	);
}

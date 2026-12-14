import type { Metadata } from "next";
import { AnswerList } from "@/components/home/AnswerList";
import { HubTemplate } from "@/components/templates/HubTemplate";
import { Card, CardGrid, CardGridItem } from "@/components/ui/Card";
import { REGIONS_ANSWERS } from "@/lib/index-blocks";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { REGIONS } from "@/lib/regions";

const title = "Cities";
const description =
	"Explore every major city and region in Cyprus: Paphos, Limassol, Larnaca, and Ayia Napa. Compare lifestyle, property, schools, and healthcare.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/regions/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: "https://realcy.app/regions/",
		type: "website",
	},
};

export default function RegionsIndexPage() {
	return (
		<HubTemplate
			header={{
				breadcrumbs: [{ label: "Home", href: "/" }, { label: "Cities" }],
				eyebrow: `${REGIONS.length} cities`,
				title,
				intro:
					"Each city has a distinct character, from Limassol's high-rise coastal energy to Paphos's laid-back appeal. Browse by city to explore property, schools, healthcare and lifestyle.",
			}}
		>
			{REGIONS[0].image ? (
				<link
					rel="preload"
					as="image"
					type="image/avif"
					href={REGIONS[0].image.srcSmall.replace(".webp", ".avif")}
					fetchPriority="high"
				/>
			) : null}
			<AnswerList
				id={REGIONS_ANSWERS.id}
				heading={REGIONS_ANSWERS.heading}
				subtitle={REGIONS_ANSWERS.subtitle}
				rows={REGIONS_ANSWERS.items}
				className="mb-12 md:mb-14"
			/>
			<h2 className="mb-5 text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
				Browse by city
			</h2>
			<CardGrid cols={2}>
				{REGIONS.map((region, i) => (
					<CardGridItem key={region.slug}>
						<Card
							variant="photo"
							headingLevel="h3"
							icon="pin"
							image={
								region.image
									? {
											src: region.image.srcSmall,
											avif: region.image.srcSmall.replace(".webp", ".avif"),
											alt: "",
											priority: i === 0,
										}
									: undefined
							}
							href={`/regions/${region.slug}/`}
							title={region.name}
							text={region.oneLiner}
						/>
					</CardGridItem>
				))}
			</CardGrid>
		</HubTemplate>
	);
}

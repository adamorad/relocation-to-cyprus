import type { Metadata } from "next";
import { HeaderFigures } from "@/components/templates/HeaderFigures";
import { HubTemplate } from "@/components/templates/HubTemplate";
import { Card, CardGrid, CardGridItem } from "@/components/ui/Card";
import { CITY_FIGURES, HUB_START_LINKS } from "@/lib/index-blocks";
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
			links={HUB_START_LINKS.cities}
			figures={
				<HeaderFigures
					title={CITY_FIGURES.title}
					layout="bars"
					figures={CITY_FIGURES.figures}
					source={CITY_FIGURES.source}
				/>
			}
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
			<h2 className="mb-5 text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
				Browse by city
			</h2>
			{/* Five cities: two per row on tablets (the odd last card spans the row), 3 + 2 on desktop. */}
			<CardGrid
				cols={2}
				className="sm:max-lg:[&>li:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-6 lg:[&>li]:col-span-2 lg:[&>li:nth-last-child(-n+2):nth-child(n+4)]:col-span-3"
			>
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
							meta={(() => {
								const rent = CITY_FIGURES.figures.find(
									(f) => f.href === `/regions/${region.slug}/` && "share" in f,
								)?.value;
								return rent ? (
									<span className="inline-flex rounded-full bg-sky px-2.5 py-1 text-[12px] font-bold leading-none text-primary-hover">
										{rent} two-bed rent a month
									</span>
								) : undefined;
							})()}
						/>
					</CardGridItem>
				))}
			</CardGrid>
		</HubTemplate>
	);
}

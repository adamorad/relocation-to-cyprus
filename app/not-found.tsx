import type { Metadata } from "next";
import { StepStrip } from "@/components/home/StepStrip";
import { TemplateMain } from "@/components/templates/TemplateMain";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardGrid, CardGridItem } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { GUIDES_START } from "@/lib/index-blocks";
import { REGIONS } from "@/lib/regions";

const CITY_NAMES = REGIONS.map((r) => r.name);
const CITIES_TEXT = `${CITY_NAMES.slice(0, -1).join(", ")} and ${CITY_NAMES.at(-1)}.`;

export const metadata: Metadata = {
	title: "Page not found",
	robots: { index: false },
};

const LINKS = [
	{
		href: "/guides/",
		icon: "paperwork",
		title: "Guides",
		text: "Practical guides for living in Cyprus.",
	},
	{
		href: "/sections/",
		icon: "community",
		title: "Local directories",
		text: "Curated services and communities.",
	},
	{
		href: "/tools/",
		icon: "checklist",
		title: "Practical tools",
		text: "Calculators, planners and trackers.",
	},
	{
		href: "/regions/",
		icon: "pin",
		title: "Cities",
		text: CITIES_TEXT,
	},
] as const;

export default function NotFound() {
	return (
		<TemplateMain>
			<PageHeader
				variant="band"
				breadcrumbs={[
					{ label: "Home", href: "/" },
					{ label: "Page not found" },
				]}
				eyebrow="404"
				title="This page could not be found."
				intro="The link may be out of date. Try the home page, search the site, or pick a section below."
				actions={
					<>
						<ButtonLink
							href="/"
							className="hover:underline hover:decoration-2 hover:underline-offset-4 hover:shadow-[inset_0_-3px_0_var(--color-ink)] focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-4"
						>
							Home page
						</ButtonLink>
						<ButtonLink
							href="/explore/"
							variant="secondary"
							className="hover:underline hover:decoration-2 hover:underline-offset-4 hover:shadow-[inset_0_0_0_2px_var(--color-primary)] focus-visible:bg-sky focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-4"
						>
							Search the site
						</ButtonLink>
					</>
				}
			/>
			<Container width="wide" className="pt-8 md:pt-10">
				<StepStrip
					id={GUIDES_START.id}
					heading={GUIDES_START.heading}
					subtitle={GUIDES_START.subtitle}
					steps={GUIDES_START.items}
					className="mb-2"
				/>
				<Section title="Popular places to start">
					<CardGrid cols={4}>
						{LINKS.map((l) => (
							<CardGridItem key={l.href}>
								<Card
									variant="icon"
									icon={l.icon}
									href={l.href}
									title={l.title}
									text={l.text}
								/>
							</CardGridItem>
						))}
					</CardGrid>
				</Section>
			</Container>
		</TemplateMain>
	);
}

import type { Metadata } from "next";
import Link from "next/link";
import { titleCaseName } from "@/app/listings/format";
import { HubTemplate } from "@/components/templates/HubTemplate";
import { Card, CardGrid, CardGridItem } from "@/components/ui/Card";
import { DEVELOPERS } from "@/lib/developers";
import { DEFAULT_OG_IMAGE } from "@/lib/og";

const SITE_URL = "https://realcy.app";
const h1 = "Cyprus property developers";
const topDevelopers = [...DEVELOPERS]
	.sort((a, b) => b.listings.length - a.listings.length)
	.slice(0, 3);
const projectCount = DEVELOPERS.reduce((n, d) => n + d.listings.length, 0);
/** Cities with the developers active there, busiest city first. */
const byCity = (() => {
	const map = new Map<string, typeof DEVELOPERS>();
	for (const dev of DEVELOPERS) {
		for (const city of new Set(dev.listings.map((l) => l.regionCity))) {
			map.set(city, [...(map.get(city) ?? []), dev]);
		}
	}
	return [...map.entries()]
		.map(([city, devs]) => ({
			city,
			devs: [...devs].sort((a, b) =>
				titleCaseName(a.name).localeCompare(titleCaseName(b.name)),
			),
		}))
		.sort((a, b) => b.devs.length - a.devs.length);
})();
const cityList = byCity.map((c) => `${c.city} (${c.devs.length})`).join(", ");
const title = `Property Developers in Cyprus: List of ${DEVELOPERS.length} by City`;
const description = `List of ${DEVELOPERS.length} property developers in Cyprus and their ${projectCount} new-build projects, by city: ${cityList}. Locations and price ranges.`;
const cityAnchor = (city: string) =>
	`developers-${city.toLowerCase().replace(/\s+/g, "-")}`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/developers/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/developers/`,
		type: "website",
	},
};

export default function DevelopersIndexPage() {
	const itemListJsonLd = {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Property developers in Cyprus",
		numberOfItems: DEVELOPERS.length,
		itemListElement: DEVELOPERS.map((dev, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: titleCaseName(dev.name),
			url: `${SITE_URL}/developers/${dev.slug}/`,
		})),
	};
	return (
		<HubTemplate
			header={{
				breadcrumbs: [
					{ label: "Home", href: "/" },
					{ label: "Property", href: "/property/" },
					{ label: "Developers" },
				],
				eyebrow: "Property developers",
				title: h1,
				intro: (
					<>
						<strong>Short answer:</strong> Realcy lists {DEVELOPERS.length}{" "}
						property developers in Cyprus behind {projectCount} new-build
						projects, by city:{" "}
						{byCity.map((c, i) => (
							<span key={c.city}>
								{i > 0 ? ", " : ""}
								<a href={`#${cityAnchor(c.city)}`} className="underline">
									{c.city}
								</a>{" "}
								({c.devs.length})
							</span>
						))}
						. The developers with the most projects are{" "}
						{topDevelopers.map((dev, i) => (
							<span key={dev.slug}>
								{i > 0 ? (i === topDevelopers.length - 1 ? " and " : ", ") : ""}
								<Link href={`/developers/${dev.slug}/`} className="underline">
									{titleCaseName(dev.name)}
								</Link>
							</span>
						))}
						. Pick a developer to see its projects, locations and price ranges,
						or browse every new-build home in the{" "}
						<Link href="/listings/" className="underline">
							new developments listings
						</Link>
						. For the wider buying picture, start at the{" "}
						<Link href="/property/" className="underline">
							Cyprus property hub
						</Link>
						. Prices are shown as stated by each developer.
					</>
				),
			}}
		>
			<h2 className="text-xl font-semibold">How to compare developers</h2>
			<ul className="mb-8 mt-3 list-disc space-y-1 pl-5">
				<li>Number of projects: shown on each developer card.</li>
				<li>Regions: the cities where each developer has projects.</li>
				<li>
					Shortlist the ones you like in{" "}
					<Link href="/my-shortlist/" className="underline">
						My shortlist
					</Link>
					.
				</li>
			</ul>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: SEO JSON-LD
				dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
			/>
			<h2 className="sr-only">All developers</h2>
			<CardGrid>
				{DEVELOPERS.map((dev) => {
					const name = titleCaseName(dev.name);
					const regions = Array.from(
						new Set(dev.listings.map((l) => l.regionCity)),
					).sort();
					return (
						<CardGridItem key={dev.slug}>
							<Card
								variant="text"
								href={`/developers/${dev.slug}/`}
								logo={{ src: dev.logo, initial: name }}
								title={name}
								meta={`${dev.listings.length} ${dev.listings.length === 1 ? "project" : "projects"}`}
								text={regions.join(", ")}
							/>
						</CardGridItem>
					);
				})}
			</CardGrid>
			<h2 className="mt-10 text-xl font-semibold">
				Property developers by city
			</h2>
			<p className="mt-2">
				A developer can build in more than one city, so it can appear under
				each.
			</p>
			{byCity.map((c) => (
				<section key={c.city} id={cityAnchor(c.city)} className="mt-6">
					<h3 className="text-lg font-semibold">
						Developers in {c.city} ({c.devs.length})
					</h3>
					<ul className="mt-2 list-disc space-y-1 pl-5 md:columns-2">
						{c.devs.map((dev) => (
							<li key={dev.slug}>
								<Link href={`/developers/${dev.slug}/`} className="underline">
									{titleCaseName(dev.name)}
								</Link>
							</li>
						))}
					</ul>
				</section>
			))}
		</HubTemplate>
	);
}

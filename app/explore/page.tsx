import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { TemplateMain } from "@/components/templates/TemplateMain";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { allTopicItems } from "@/lib/topic-map";
import { hubHref, PROPERTY_AREA, TOPICS } from "@/lib/topics";
import ExploreClient from "./ExploreClient";

const SITE_URL = "https://realcy.app";
const title = "Search guides, directories and tools";
const description =
	"Search every guide, directory, tool, city page and new development on RealCy.app, or browse by topic.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/explore/" },
	openGraph: {
		images: [DEFAULT_OG_IMAGE],
		title,
		description,
		url: `${SITE_URL}/explore/`,
		type: "website",
	},
};

type BrowseGroup = {
	title: string;
	href?: string;
	items: { name: string; href: string }[];
};

/**
 * One group per topic: the heading links to the topic hub, then the listed
 * directories whose primary topic it is (de-listed directories never
 * appear). The Property area follows the topics with its directories,
 * developments and developers. Built from lib/topics.ts and lib/topic-map.ts, so it follows the
 * topic structure. Replaces the old private category list (archived at
 * archive/app/explore/categories.ts).
 */
const directories = allTopicItems().filter(
	(i) => i.type === "directory" && i.listed,
);
const BROWSE: BrowseGroup[] = [
	...TOPICS.map((t) => ({
		title: t.name,
		href: hubHref(t),
		items: directories
			.filter((d) => d.topic === t.slug)
			.map((d) => ({ name: d.title, href: d.href })),
	})),
	{
		title: PROPERTY_AREA.name,
		href: hubHref(PROPERTY_AREA),
		items: [
			{ name: "New developments", href: "/listings/" },
			{ name: "Developers", href: "/developers/" },
			...directories
				.filter((d) => d.topic === PROPERTY_AREA.slug)
				.map((d) => ({ name: d.title, href: d.href })),
		],
	},
	{
		title: "More ways to browse",
		items: [
			{ name: "All guides", href: "/guides/" },
			{ name: "All tools", href: "/tools/" },
			{ name: "All local directories", href: "/sections/" },
			{ name: "Cities", href: "/regions/" },
		],
	},
];

export default function ExplorePage() {
	return (
		<TemplateMain>
			<PageHeader
				breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
				eyebrow="Search"
				title="Search RealCy.app"
				intro="Find guides, directories, tools, city pages and new developments."
			/>
			<Container width="wide" className="pt-8">
				<Suspense fallback={<div className="min-h-11" aria-hidden="true" />}>
					<ExploreClient />
				</Suspense>

				<Section title="Browse by topic or area" className="mt-12">
					<div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
						{BROWSE.filter((group) => group.items.length > 0).map((group) => (
							<div
								key={group.title}
								className="mb-4 break-inside-avoid rounded-card border border-line bg-white p-5"
							>
								<h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink">
									{group.href ? (
										<Link
											href={group.href}
											className="-mx-2 inline-flex min-h-11 items-center rounded-md px-2 text-primary underline-offset-4 transition-colors hover:bg-sky hover:text-primary-hover hover:underline hover:decoration-2 focus-visible:bg-sky focus-visible:underline focus-visible:decoration-2"
										>
											{group.title}
										</Link>
									) : (
										group.title
									)}
								</h3>
								<ul className="space-y-1.5">
									{group.items.map((item) => (
										<li key={item.href}>
											<Link
												href={item.href}
												className="-mx-2 flex min-h-11 items-center rounded-md px-2 py-1 text-sm text-ink underline-offset-4 transition-colors hover:bg-sky hover:text-primary-hover hover:underline hover:decoration-2 hover:shadow-[inset_3px_0_0_var(--color-primary)] focus-visible:bg-sky focus-visible:underline focus-visible:decoration-2"
											>
												{item.name}
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Section>
			</Container>
		</TemplateMain>
	);
}

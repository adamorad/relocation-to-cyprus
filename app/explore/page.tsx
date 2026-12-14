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
					<div className="columns-1 gap-x-10 sm:columns-2 lg:columns-3">
						{BROWSE.filter((group) => group.items.length > 0).map((group) => (
							<div
								key={group.title}
								className="mb-7 break-inside-avoid border-t-2 border-ink pt-2"
							>
								<h3 className="flex items-baseline justify-between gap-3 text-[15px] font-extrabold text-ink">
									{group.href ? (
										<Link
											href={group.href}
											className="rc-explore-link -mx-1.5 inline-flex min-h-11 items-center rounded px-1.5 lg:min-h-9"
										>
											{group.title}
										</Link>
									) : (
										<span className="inline-flex min-h-11 items-center lg:min-h-9">
											{group.title}
										</span>
									)}
									<span className="shrink-0 text-[13px] font-bold text-muted">
										{group.items.length}
									</span>
								</h3>
								<ul>
									{group.items.map((item) => (
										<li key={item.href} className="border-t border-line">
											{/* No viewport prefetch: ~60 list links would each fetch a page payload while a phone scrolls. */}
											<Link
												href={item.href}
												prefetch={false}
												className="rc-explore-link -mx-1.5 flex min-h-11 items-center rounded px-1.5 text-[15px] text-ink lg:min-h-[30px] lg:text-sm"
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

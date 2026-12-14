import Link from "next/link";
import { Arrow } from "@/components/home/Arrow";
import { SectionSpy } from "@/components/SectionSpy";
import { type ItemTopicSlug, PROPERTY_AREA, TOPICS } from "@/lib/topics";

export type GuideRow = {
	href: string;
	title: string;
	topic: ItemTopicSlug;
	/** Step tag, e.g. "First 30 days · Step 02". */
	tag?: string;
};

/** How many rows each topic shows before "Show all". */
const SHOWN = 6;

const HOMES = [...TOPICS, PROPERTY_AREA];

/** Topics that have guides, in menu order, with their rows (step guides first). */
export function guideGroups(rows: ReadonlyArray<GuideRow>) {
	return HOMES.map((t) => ({
		slug: t.slug,
		name: t.name,
		short: t.shortName,
		rows: rows
			.filter((r) => r.topic === t.slug)
			.sort((a, b) => (a.tag ? 0 : 1) - (b.tag ? 0 : 1)),
	})).filter((g) => g.rows.length > 0);
}

/**
 * /guides/ index: a topic rail (sticky on desktop) and one compact list per
 * topic, six rows shown and the rest behind "Show all" (a <details>, so it
 * works without JavaScript and every link stays in the HTML).
 */
export function GuideIndex({ rows }: { rows: ReadonlyArray<GuideRow> }) {
	const groups = guideGroups(rows);
	return (
		<div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
			<nav
				aria-label="Guide topics"
				className="-mx-4 mb-8 overflow-x-auto px-4 lg:sticky lg:top-24 lg:mx-0 lg:mb-0 lg:self-start lg:overflow-visible lg:px-0"
			>
				<p className="mb-2 hidden text-[13px] font-bold uppercase tracking-[0.14em] text-primary lg:block">
					Topics
				</p>
				<ul className="flex gap-2 lg:block lg:border-t lg:border-ink">
					{groups.map((g) => (
						<li key={g.slug} className="shrink-0 lg:border-b lg:border-line">
							<a
								href={`#topic-${g.slug}`}
								className="rc-explore-link rc-topic-link flex min-h-11 items-center justify-between gap-3 whitespace-nowrap rounded-full border border-line bg-white px-4 text-[15px] font-semibold text-ink lg:rounded-md lg:border-0 lg:bg-transparent lg:px-2"
							>
								{g.short}
								<span className="text-[13px] font-bold opacity-70">
									{g.rows.length}
								</span>
							</a>
						</li>
					))}
				</ul>
				<SectionSpy navLabel="Guide topics" unlinkCurrent />
			</nav>
			<div>
				{groups.map((g) => (
					<section
						key={g.slug}
						id={`topic-${g.slug}`}
						aria-labelledby={`topic-${g.slug}-title`}
						className="mb-12 scroll-mt-24"
					>
						<div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-2">
							<h2
								id={`topic-${g.slug}-title`}
								className="text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-ink md:text-[26px]"
							>
								{g.name}
							</h2>
							<span className="shrink-0 text-[13px] font-bold text-muted">
								{g.rows.length} guides
							</span>
						</div>
						<Rows rows={g.rows.slice(0, SHOWN)} />
						{g.rows.length > SHOWN ? (
							<details className="rc-more group">
								<summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 border-b border-line px-1 text-[15px] font-bold text-primary-hover hover:bg-sky focus-visible:bg-sky [&::-webkit-details-marker]:hidden">
									<span className="group-open:hidden">
										Show all {g.rows.length} {g.short.toLowerCase()} guides
									</span>
									<span className="hidden group-open:inline">Show fewer</span>
									<svg
										aria-hidden="true"
										viewBox="0 0 12 12"
										className="h-3 w-3 transition-transform duration-150 group-open:rotate-180"
									>
										<path
											d="M2 4l4 4 4-4"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										/>
									</svg>
								</summary>
								<Rows rows={g.rows.slice(SHOWN)} />
							</details>
						) : null}
					</section>
				))}
			</div>
		</div>
	);
}

function Rows({ rows }: { rows: ReadonlyArray<GuideRow> }) {
	return (
		<ul>
			{rows.map((r) => (
				<li key={r.href}>
					<Link
						href={r.href}
						className="rc-answer group grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-line px-1 py-3 text-ink md:grid-cols-[minmax(0,1fr)_auto_24px]"
					>
						<span className="text-[16px] font-semibold leading-snug">
							{r.title}
						</span>
						{r.tag ? (
							<span className="col-start-1 row-start-2 justify-self-start whitespace-nowrap rounded-full bg-sky px-2.5 py-1 text-[12px] font-bold leading-none text-primary-hover md:col-start-2 md:row-start-1">
								{r.tag}
							</span>
						) : null}
						<span className="rc-answer-go col-start-2 row-span-2 row-start-1 flex h-8 w-8 items-center justify-center rounded-full bg-sky md:col-start-3 md:row-span-1 md:h-6 md:w-6 md:bg-transparent">
							<Arrow />
						</span>
					</Link>
				</li>
			))}
		</ul>
	);
}

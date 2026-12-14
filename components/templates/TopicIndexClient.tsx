"use client";

import type { IconName } from "@/components/icons/Icon";
import { Card, CardGrid, CardGridItem, fillSpan } from "@/components/ui/Card";
import { ChipGroup, type ChipOption } from "@/components/ui/Chip";
import {
	type ItemTopicSlug,
	isItemTopicSlug,
	itemTopicBySlug,
	PROPERTY_AREA,
	TOPIC_SLUGS,
	TOPICS,
} from "@/lib/topics";
import { UrlPrefilter, useUrlFilter } from "./UrlFilter";

export type IndexCard = {
	href: string;
	title: string;
	description: string;
	/** Primary topic, or "property" for the Property area. */
	topic: ItemTopicSlug;
	/** `icon` variant: a headline figure with a short label, shown instead of the icon. */
	figure?: { value: string; label: string };
	/** `icon` variant: the card's own icon (falls back to the topic icon). */
	icon?: IconName;
	/** Step tag, e.g. "Before you move · Step 02" (lib/index-blocks stepTag). */
	tag?: string;
};

function Tag({ text }: { text?: string }) {
	return text ? (
		<span className="inline-flex rounded-full bg-sky px-2.5 py-1 text-[12px] font-bold leading-none text-primary-hover">
			{text}
		</span>
	) : undefined;
}

/** "none" = an unknown `?topic=` value: shows the empty note, not every item. */
type Filter = ItemTopicSlug | "all" | "none";

/** The eight topics, then the Property area (`?topic=property`). */
const HOMES = [...TOPICS, PROPERTY_AREA];
const HOME_SLUGS: ReadonlyArray<ItemTopicSlug> = [
	...TOPIC_SLUGS,
	PROPERTY_AREA.slug,
];

/**
 * The Property area has no spot illustration of its own; it uses the
 * painted home-page neighbourhood scene (same watercolour style).
 */
const PROPERTY_IMAGE = {
	srcSmall: "/images/home/hero-neighborhood-780.webp",
	width: 780,
	height: 390,
};

const parseTopic = (q: string): Filter => (isItemTopicSlug(q) ? q : "none");

/**
 * Topic filter chips (URL-readable `?topic=`) and a card grid for the
 * /guides/, /sections/ and /tools/ indexes. Indexes filter by primary topic
 * only (hubs also list secondary items). The static HTML lists every item;
 * `UrlPrefilter` applies a preset `?topic=` before first paint, so there is
 * no layout jump. A topic with no items here, or an unknown one, shows an
 * empty note with a link back to everything.
 */
export function TopicIndexClient({
	path,
	items,
	noun,
	variant,
}: {
	/** Index path, e.g. "/guides/", used to write `?topic=` back to the URL. */
	path: string;
	items: IndexCard[];
	/** Plural noun for the hidden heading, e.g. "guides". */
	noun: string;
	/** `text`: topic badge above the title; `icon`: the topic's icon tile. */
	variant: "text" | "icon";
}) {
	const {
		value: active,
		set: onChange,
		scopeRef,
	} = useUrlFilter<Filter>({
		param: "topic",
		path,
		initial: "all",
		parse: parseTopic,
	});

	const options: ChipOption<Filter>[] = [
		{ value: "all", label: "All", count: items.length },
		...HOMES.map((t) => ({
			value: t.slug,
			label: t.shortName,
			count: items.filter((i) => i.topic === t.slug).length,
		})).filter((o) => o.count > 0),
	];

	const visible =
		active === "all" ? items : items.filter((i) => i.topic === active);
	const activeTopic = isItemTopicSlug(active)
		? itemTopicBySlug(active)
		: undefined;
	const emptyTopics = HOME_SLUGS.filter(
		(t) => !items.some((i) => i.topic === t),
	);

	return (
		<div ref={scopeRef} suppressHydrationWarning>
			<UrlPrefilter
				param="topic"
				values={HOME_SLUGS}
				unknown="none"
				empty={emptyTopics}
			/>
			<ChipGroup
				label="Filter by topic"
				scrollOnPhone
				options={options}
				value={active}
				onChange={onChange}
			/>
			<h2 className="sr-only">
				{activeTopic
					? `${activeTopic.name} ${noun}`
					: active === "none"
						? `No ${noun}`
						: `All ${noun}`}
			</h2>
			{/* Always in the DOM (text never changes) so the pre-paint filter can show it. */}
			<div
				data-empty-note
				data-show={visible.length === 0 ? "" : undefined}
				className="mt-6 hidden rounded-card border border-line bg-sky p-5 data-show:block"
			>
				<p className="text-base text-ink">No {noun} match this topic yet.</p>
				<a
					href={path}
					onClick={(e) => {
						e.preventDefault();
						onChange("all");
					}}
					className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary-hover underline underline-offset-2"
				>
					Show all {noun}
				</a>
			</div>
			{HOMES.map((t) => {
				const group = visible.filter((i) => i.topic === t.slug);
				if (group.length === 0) return null;
				const img =
					"image" in t && t.image
						? t.image
						: t.slug === PROPERTY_AREA.slug
							? PROPERTY_IMAGE
							: undefined;
				const isPhoto = img === PROPERTY_IMAGE;
				return (
					<section
						key={t.slug}
						data-filter-item={t.slug}
						aria-labelledby={`group-${t.slug}`}
						className="rc-defer mt-10 first-of-type:mt-6"
					>
						<div className="mb-4 flex items-end gap-4 border-b border-line pb-3">
							{img ? (
								// biome-ignore lint/performance/noImgElement: static export, pre-sized WebP
								<img
									src={img.srcSmall}
									alt=""
									width={120}
									height={Math.round((img.height / img.width) * 120)}
									loading="lazy"
									decoding="async"
									className={`h-16 w-auto shrink-0 md:h-24 ${isPhoto ? "rounded-xl object-cover" : ""}`}
								/>
							) : null}
							<h3
								id={`group-${t.slug}`}
								className="text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-ink md:text-[26px]"
							>
								{t.name}
							</h3>
							<span className="mb-1 ml-auto shrink-0 rounded-full bg-sky px-3 py-1 text-[13px] font-bold text-primary-hover">
								{group.length}{" "}
								{group.length === 1 ? noun.replace(/s$/, "") : noun}
							</span>
						</div>
						<CardGrid cols={6}>
							{group.map((i, n) => {
								const span = fillSpan(n, group.length);
								// A card that spans a whole row lays out sideways on large screens.
								const wideText = span.wide
									? "lg:grid lg:grid-cols-[240px_1fr] lg:gap-x-10 lg:[&>*:first-child]:row-span-3"
									: "";
								const wideIcon = span.wide
									? "lg:flex-row lg:items-center lg:gap-6 lg:[&>div]:mt-0"
									: "";
								return variant === "text" ? (
									<CardGridItem
										key={i.href}
										filter={i.topic}
										className={span.className}
									>
										<Card
											variant="text"
											href={i.href}
											title={i.title}
											text={
												<span className="line-clamp-3">{i.description}</span>
											}
											meta={<Tag text={i.tag} />}
										/>
									</CardGridItem>
								) : i.figure ? (
									<CardGridItem
										key={i.href}
										filter={i.topic}
										className={span.className}
									>
										<Card
											variant="text"
											className={wideText}
											href={i.href}
											eyebrow={
												<span className="flex min-h-16 flex-col justify-start">
													<span className="block text-[30px] font-extrabold leading-none tracking-[-0.03em] text-primary-hover">
														{i.figure.value}
													</span>
													<span className="mt-1.5 block text-[13px] font-semibold leading-snug text-muted">
														{i.figure.label}
													</span>
												</span>
											}
											title={i.title}
											text={
												<span className="line-clamp-2">{i.description}</span>
											}
											meta={<Tag text={i.tag} />}
										/>
									</CardGridItem>
								) : (
									<CardGridItem
										key={i.href}
										filter={i.topic}
										className={span.className}
									>
										<Card
											variant="icon"
											className={wideIcon}
											icon={i.icon ?? t.icon ?? "pin"}
											href={i.href}
											title={i.title}
											text={
												<span className="line-clamp-3">{i.description}</span>
											}
											meta={<Tag text={i.tag} />}
										/>
									</CardGridItem>
								);
							})}
						</CardGrid>
					</section>
				);
			})}
		</div>
	);
}

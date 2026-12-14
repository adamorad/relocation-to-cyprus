import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons/Icon";

export type CardVariant = "icon" | "text" | "photo" | "row";

export type CardProps = {
	variant?: CardVariant;
	title: ReactNode;
	text?: ReactNode;
	/** Whole card becomes one link. Without it the card is a static article. */
	href?: string;
	icon?: IconName;
	/** Small label above the title (text, photo and row variants). */
	eyebrow?: ReactNode;
	/**
	 * Logo tile (text and row variants), e.g. a developer logo. `alt` defaults
	 * to "" because the card title already names the brand; without `src` the
	 * tile shows `initial`.
	 */
	logo?: CardLogo;
	/** Top image for `photo`; alt is required ("" when decorative). */
	/** Photo variant: `avif` is a smaller copy, `priority` marks the first screen. */
	image?: { src: string; alt: string; avif?: string; priority?: boolean };
	/** Extra line under the text (city, price, count). */
	meta?: ReactNode;
	/** Actions or contact links. Only rendered when the card has no href. */
	footer?: ReactNode;
	headingLevel?: "h2" | "h3" | "h4";
	className?: string;
};

export type CardLogo = {
	src?: string | null;
	alt?: string;
	/** Fallback letter when there is no image. */
	initial?: string;
};

const LOGO_SIZE = { sm: 48, md: 64 } as const;

/**
 * Square logo tile with a consistent size, border and sky background.
 * Lazy-loaded plain img (static export, logos are small and pre-sized).
 */
export function LogoTile({
	logo,
	size = "sm",
	eager = false,
}: {
	logo: CardLogo;
	size?: keyof typeof LOGO_SIZE;
	eager?: boolean;
}) {
	const px = LOGO_SIZE[size];
	const box = size === "sm" ? "h-12 w-12" : "h-16 w-16";
	if (logo.src) {
		return (
			// biome-ignore lint/performance/noImgElement: static export, small pre-sized logos
			<img
				src={logo.src}
				alt={logo.alt ?? ""}
				width={px}
				height={px}
				loading={eager ? "eager" : "lazy"}
				decoding="async"
				className={`${box} shrink-0 rounded-xl border border-line bg-white object-contain p-1`}
			/>
		);
	}
	if (!logo.initial) return null;
	return (
		<span
			aria-hidden="true"
			className={`${box} flex shrink-0 items-center justify-center rounded-xl bg-sky-strong text-lg font-bold text-primary`}
		>
			{logo.initial.charAt(0).toUpperCase()}
		</span>
	);
}

const BASE = "rounded-card border border-line bg-white text-ink shadow-rc";
const LINK = "rc-card";

function IconTile({
	name,
	size = "md",
}: {
	name: IconName;
	size?: "sm" | "md";
}) {
	return (
		<span
			className={`flex shrink-0 items-center justify-center bg-sky-strong text-primary ${
				size === "md" ? "h-14 w-14 rounded-2xl" : "h-12 w-12 rounded-field"
			}`}
		>
			<Icon name={name} size={size === "md" ? 28 : 24} />
		</span>
	);
}

/**
 * Card in four variants. With `href` the whole card is a single link with a
 * focus ring and primary hover border; never nest buttons or links inside it.
 */
export function Card({
	variant = "text",
	title,
	text,
	href,
	icon,
	logo,
	eyebrow,
	image,
	meta,
	footer,
	headingLevel = "h3",
	className = "",
}: CardProps) {
	const H = headingLevel;
	const heading = (
		<H className="rc-card-title text-base font-bold leading-snug text-ink">
			{title}
		</H>
	);
	const body = text ? (
		<p className="mt-1 text-base leading-normal text-muted">{text}</p>
	) : null;
	const metaEl = meta ? (
		<div className="mt-2 text-sm text-muted">{meta}</div>
	) : null;
	const eyebrowEl = eyebrow ? <div className="mb-2">{eyebrow}</div> : null;

	let inner: ReactNode;
	let layout: string;
	switch (variant) {
		case "icon":
			layout = "flex flex-col items-start p-5";
			inner = (
				<>
					{icon ? <IconTile name={icon} /> : null}
					<div className={icon ? "mt-4" : undefined}>
						{heading}
						{body}
						{metaEl}
					</div>
				</>
			);
			break;
		case "photo":
			layout = "flex flex-col overflow-hidden";
			inner = (
				<>
					<div className="rc-card-art relative aspect-video w-full shrink-0 bg-sky-strong">
						{image ? (
							<picture>
								{image.avif ? (
									<source type="image/avif" srcSet={image.avif} />
								) : null}
								<Image
									src={image.src}
									alt={image.alt}
									fill
									loading={image.priority ? "eager" : "lazy"}
									fetchPriority={image.priority ? "high" : undefined}
									sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
									className="object-cover"
								/>
							</picture>
						) : icon ? (
							<span className="absolute inset-0 flex items-center justify-center text-primary">
								<Icon name={icon} size={40} />
							</span>
						) : null}
					</div>
					<div className="flex-1 p-4">
						{eyebrowEl}
						{heading}
						{body}
						{metaEl}
					</div>
				</>
			);
			break;
		case "row":
			layout = "flex min-h-11 items-center gap-4 p-4";
			inner = (
				<>
					{logo ? (
						<LogoTile logo={logo} />
					) : icon ? (
						<IconTile name={icon} size="sm" />
					) : null}
					<div className="min-w-0 flex-1">
						{eyebrowEl}
						{heading}
						{text ? (
							<p className="text-base leading-snug text-muted">{text}</p>
						) : null}
						{metaEl}
					</div>
				</>
			);
			break;
		default:
			layout = "flex flex-col p-5";
			// Text cards are used for directory entries: location line under the title.
			inner = (
				<>
					{logo ? (
						<div className="mb-3">
							<LogoTile logo={logo} />
						</div>
					) : null}
					{eyebrowEl}
					{heading}
					{meta ? <div className="mt-1 text-sm text-muted">{meta}</div> : null}
					{body}
				</>
			);
	}

	if (href) {
		return (
			<Link
				href={href}
				className={`${BASE} ${LINK} ${layout} h-full w-full ${className}`}
			>
				{inner}
			</Link>
		);
	}
	// Directory entries (text cards with contact details) size to their own
	// content, the contact block right under the text, instead of stretching to
	// the tallest card in the row and leaving a gap in the middle.
	const packed = variant === "text" && !!footer;
	return (
		<article
			data-packed={packed ? "" : undefined}
			className={`${BASE} ${layout} ${packed ? "self-start" : "h-full"} w-full ${className}`}
		>
			{inner}
			{packed && !text ? (
				<p className="mt-1 text-base leading-normal text-muted">
					No description yet: ask what it offers and what it costs.
				</p>
			) : null}
			{footer ? (
				<div className={`${packed ? "" : "mt-auto "}w-full pt-4`}>
					<div className="border-t border-line pt-2 text-sm">{footer}</div>
				</div>
			) : null}
		</article>
	);
}

const COLS = {
	1: "grid-cols-1",
	2: "grid-cols-1 sm:grid-cols-2",
	3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
	4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
	/** Three per row on large screens, on a 6-track grid so the last row can be filled (see `fillSpan`). */
	6: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-6",
} as const;

/**
 * Column spans for item `i` of `n` in a `cols={6}` grid so the last row has
 * no holes: three per row on large screens, a lone last card spans the row
 * and a last pair splits it; on two columns a lone last card spans both.
 * `wide` is true when the card spans a whole large-screen row.
 */
export function fillSpan(
	i: number,
	n: number,
): { className: string; wide: boolean } {
	const rest = n % 3;
	const lastRow = i >= n - rest;
	const lg = !lastRow
		? "lg:col-span-2"
		: rest === 1
			? "lg:col-span-6"
			: "lg:col-span-3";
	const sm = n % 2 === 1 && i === n - 1 ? "sm:col-span-2" : "";
	return { className: `${lg} ${sm}`.trim(), wide: lastRow && rest === 1 };
}

/**
 * Responsive list of cards (1/2/3 columns by default). Renders a `ul`. A grid
 * of packed directory cards becomes a masonry of columns (globals.css,
 * "Directory masonry") so shorter cards leave no holes.
 */
export function CardGrid({
	cols = 3,
	className = "",
	children,
}: {
	cols?: keyof typeof COLS;
	className?: string;
	children: ReactNode;
}) {
	return (
		<ul
			data-cols={cols}
			className={`rc-grid grid gap-4 ${COLS[cols]} ${className}`}
		>
			{children}
		</ul>
	);
}

/**
 * Grid cell wrapper so cards stretch to equal height. `filter` is written to
 * `data-filter-item` for the pre-paint URL filter (components/templates/UrlFilter.tsx).
 */
export function CardGridItem({
	filter,
	id,
	className = "",
	children,
}: {
	filter?: string;
	/** Extra classes on the cell, e.g. column spans from `fillSpan`. */
	className?: string;
	/** Anchor id for a shareable `#fragment` URL. */
	id?: string;
	children: ReactNode;
}) {
	return (
		<li
			id={id}
			className={`flex ${id ? "scroll-mt-24" : ""} ${className}`.trim()}
			data-filter-item={filter}
		>
			{children}
		</li>
	);
}

import type { ReactNode } from "react";
import { SectionSpy } from "@/components/SectionSpy";
import { Callout } from "@/components/ui/Callout";
import { Container } from "@/components/ui/Container";
import { PageHeader, type PageHeaderProps } from "@/components/ui/PageHeader";
import { TemplateMain, type TemplateMainProps } from "./TemplateMain";

export type TocItem = { id: string; label: string };

/**
 * Article page (guides, About): plain header, reading-width body with
 * `.guide-body` typography, optional TOC (right rail on wide screens, block at
 * the top on mobile), then extras, related block, legal note.
 *
 * `children` must be the prose `<section id>` elements themselves (the
 * `.guide-body > section[id]` styles use the child combinator). Embedded tools
 * can sit between them.
 */
export function ArticleTemplate({
	header,
	sponsor,
	steps,
	hero,
	share,
	toc,
	tocLabel = "In this guide",
	afterBody,
	related,
	legal,
	children,
	...main
}: TemplateMainProps & {
	header: PageHeaderProps;
	/** Paid "Sponsored by" unit (SponsorSlot), directly under the header. */
	sponsor?: ReactNode;
	/** Where this page sits in the ordered steps (StepBar), under the header. */
	steps?: ReactNode;
	/**
	 * Hero image above the body (eager, it is the LCP). With `srcSmall`,
	 * `width` and `height` it renders an 800w/1600w srcset at that ratio.
	 */
	hero?: {
		src: string;
		alt: string;
		srcSmall?: string;
		width?: number;
		height?: number;
	};
	share?: ReactNode;
	toc?: TocItem[];
	tocLabel?: string;
	/** FAQ or other blocks after the body. */
	afterBody?: ReactNode;
	/** Related block, usually a Section with a CardGrid. */
	related?: ReactNode;
	/** Legal / disclaimer text, rendered as a legal Callout. */
	legal?: ReactNode;
	children: ReactNode;
}) {
	const hasToc = !!toc && toc.length > 0;
	return (
		<TemplateMain {...main}>
			<Container width={hasToc ? "wide" : "reading"}>
				<div
					className={
						hasToc
							? "lg:grid lg:grid-cols-[minmax(0,720px)_300px] lg:justify-between lg:gap-x-12 lg:[grid-template-areas:'header_toc'_'body_toc']"
							: undefined
					}
				>
					<div className="min-w-0 lg:[grid-area:header]">
						<PageHeader {...header} contained={false} />
						{steps ? <div className="mt-6">{steps}</div> : null}
						{sponsor ? <div className="mt-6">{sponsor}</div> : null}
						{hero ? (
							// <picture> stops React emitting an image preload hint into the
							// RSC payload, so prefetching this guide from another page does
							// not download its hero there.
							<picture className="mt-6 block overflow-hidden rounded-card">
								<img
									src={hero.src}
									srcSet={
										hero.srcSmall
											? `${hero.srcSmall} 800w, ${hero.src} 1600w`
											: undefined
									}
									sizes={
										hero.srcSmall
											? "(min-width: 1024px) 720px, calc(100vw - 40px)"
											: undefined
									}
									alt={hero.alt}
									className={`${hero.width ? "h-auto" : "aspect-[2/1]"} w-full object-cover`}
									loading="eager"
									fetchPriority="high"
									width={hero.width ?? 1200}
									height={hero.height ?? 630}
								/>
							</picture>
						) : null}
						{share}
					</div>

					{hasToc ? (
						<nav
							aria-label={tocLabel}
							data-pagefind-ignore
							className="mt-6 rounded-card border border-line bg-sky p-4 lg:sticky lg:top-24 lg:mt-8 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:[grid-area:toc]"
						>
							<p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
								{tocLabel}
							</p>
							{/* Number column + link column so the number stays on the link's line on phones. */}
							<ol className="list-none space-y-1 text-sm text-ink">
								{toc.map((t, i) => (
									<li
										key={t.id}
										className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center lg:block"
									>
										<span
											aria-hidden="true"
											className="tabular-nums text-muted lg:hidden"
										>
											{i + 1}.
										</span>
										<a
											href={`#${t.id}`}
											className="rc-toc-link -mr-2 inline-flex justify-self-start lg:-ml-2 min-h-11 items-center rounded-md px-2 py-1 text-primary-hover underline decoration-1 underline-offset-2 transition-colors hover:bg-white hover:text-ink hover:decoration-2 hover:shadow-[inset_3px_0_0_var(--color-primary)] focus-visible:bg-white focus-visible:decoration-2 lg:min-h-8"
										>
											{t.label}
										</a>
									</li>
								))}
							</ol>
							<SectionSpy navLabel={tocLabel} />
						</nav>
					) : null}

					<div className="min-w-0 lg:[grid-area:body]">
						<article className="guide-body mt-8">{children}</article>
						{afterBody}
						{related ? <div className="mt-12">{related}</div> : null}
						{legal ? (
							<Callout tone="legal" className="mt-10">
								{legal}
							</Callout>
						) : null}
					</div>
				</div>
			</Container>
		</TemplateMain>
	);
}

import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container, type ContainerWidth } from "./Container";

export type PageHeaderProps = {
	breadcrumbs: Crumb[];
	eyebrow?: ReactNode;
	title: ReactNode;
	intro?: ReactNode;
	/** Extra line under the intro (byline, counts). */
	meta?: ReactNode;
	/** Buttons row under the intro (primary page actions). */
	actions?: ReactNode;
	/**
	 * Compact control beside the H1 (e.g. a save/heart icon button). Sits on
	 * the title's first line at every width, never on a row of its own.
	 */
	titleAction?: ReactNode;
	/** Panel beside the title block on wide screens, under it on phones. */
	aside?: ReactNode;
	/** Width of the aside on wide screens (default 380px). */
	asideWidth?: string;
	/** `band` = full-bleed sky background. */
	variant?: "plain" | "band";
	width?: ContainerWidth;
	/** Emit BreadcrumbList JSON-LD (default true). */
	breadcrumbJsonLd?: boolean;
	/** Render the title as a div instead of an H1 (showcase previews only). */
	titleAs?: "h1" | "div";
	/** Wrap in Container (default). Templates with their own grid pass false. */
	contained?: boolean;
};

const TITLE =
	"min-w-0 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl";
/** Hub bands: headline at least 3x the 16px body text on wide screens. */
const BAND_TITLE =
	"min-w-0 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-5xl";

/** Breadcrumb, eyebrow, H1, intro and actions with the same top spacing everywhere. */
export function PageHeader({
	breadcrumbs,
	eyebrow,
	title,
	intro,
	meta,
	actions,
	aside,
	asideWidth = "lg:w-[380px]",
	titleAction,
	variant = "plain",
	width = "wide",
	breadcrumbJsonLd = true,
	titleAs: TitleTag = "h1",
	contained = true,
}: PageHeaderProps) {
	const band = variant === "band";
	const Wrap = contained ? Container : Bare;
	return (
		<header
			className={
				band
					? "border-b border-line bg-sky pb-8 pt-6 md:pb-10 md:pt-8"
					: "pt-6 md:pt-8"
			}
		>
			<Wrap width={width}>
				<Breadcrumbs items={breadcrumbs} jsonLd={breadcrumbJsonLd} />
				<div className={aside ? "lg:flex lg:items-start lg:gap-12" : undefined}>
					<div className="mt-6 max-w-3xl">
						{eyebrow ? (
							<p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
								{eyebrow}
							</p>
						) : null}
						{titleAction ? (
							<div
								className={`flex items-start justify-between gap-3 md:justify-start md:gap-5 ${eyebrow ? "mt-2" : ""}`}
							>
								<TitleTag className={band ? BAND_TITLE : TITLE}>
									{title}
								</TitleTag>
								<div className="shrink-0">{titleAction}</div>
							</div>
						) : (
							<TitleTag
								className={`${band ? BAND_TITLE : TITLE} ${eyebrow ? "mt-2" : ""}`}
							>
								{title}
							</TitleTag>
						)}
						{intro ? (
							<p className="mt-3 text-lg leading-normal text-muted">{intro}</p>
						) : null}
						{meta ? (
							<div className="mt-3 text-sm text-muted">{meta}</div>
						) : null}
						{actions ? (
							<div className="mt-5 flex flex-wrap gap-3">{actions}</div>
						) : null}
					</div>
					{aside ? (
						<div className={`mt-6 lg:ml-auto lg:shrink-0 ${asideWidth}`}>
							{aside}
						</div>
					) : null}
				</div>
			</Wrap>
		</header>
	);
}

function Bare({ children }: { width?: ContainerWidth; children: ReactNode }) {
	return <>{children}</>;
}

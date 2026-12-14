import Link from "next/link";

export type HeaderFigure = {
	/** The number, as shown ("€2,200", "183 days", "18"). */
	value: string;
	/** What it measures, one short line. */
	label: string;
	href: string;
	/** 0 to 1: draws a bar under the row (bars layout). Omit for no bar. */
	share?: number;
};

/**
 * Data panel for a hub band header, in place of an illustration. `bars`: one
 * row per figure with a proportional bar (counts, rents); `grid`: two
 * columns of large figures (one-line answers). Every row links to the page
 * that states the figure.
 */
export function HeaderFigures({
	title,
	figures,
	layout,
	source,
}: {
	title: string;
	figures: ReadonlyArray<HeaderFigure>;
	layout: "bars" | "grid";
	/** Source line under the panel. */
	source?: string;
}) {
	return (
		<section
			aria-label={title}
			className="rounded-card border border-ink/10 bg-white px-5 pb-4 pt-5 shadow-[0_1px_0_rgb(11_33_69/6%)]"
		>
			<p className="text-[13px] font-bold uppercase tracking-[0.14em] text-primary">
				{title}
			</p>
			{layout === "grid" ? (
				<ul className="mt-3 grid grid-cols-2 gap-x-4">
					{figures.map((f) => (
						<li key={f.href + f.value} className="border-t border-line">
							<Link
								href={f.href}
								className="rc-figure -mx-2 flex min-h-11 flex-col rounded-md px-2 py-3"
							>
								<span className="rc-figure-value text-[30px] font-extrabold leading-none tracking-[-0.03em] text-ink">
									{f.value}
								</span>
								<span className="mt-1.5 text-[13px] font-semibold leading-snug text-muted">
									{f.label}
								</span>
							</Link>
						</li>
					))}
				</ul>
			) : (
				<ul
					className={
						figures.length > 6
							? "mt-2 sm:grid sm:grid-cols-2 sm:gap-x-6"
							: "mt-2"
					}
				>
					{figures.map((f) => (
						<li
							key={f.href + f.value}
							className={
								figures.length > 6
									? "border-t border-line"
									: "border-t border-line first:border-t-0"
							}
						>
							<Link
								href={f.href}
								className="rc-figure -mx-2 grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 rounded-md px-2 py-2.5"
							>
								<span className="text-[15px] font-semibold leading-snug text-ink">
									{f.label}
								</span>
								<span className="rc-figure-value text-[22px] font-extrabold leading-none tracking-[-0.02em] text-ink">
									{f.value}
								</span>
								{f.share !== undefined ? (
									<span
										aria-hidden="true"
										className="rc-figure-track col-span-2 mt-1.5 block h-1.5 rounded-full bg-sky"
									>
										<span
											className="rc-figure-bar block h-full rounded-full bg-primary"
											style={{
												width: `${Math.max(4, Math.round(f.share * 100))}%`,
											}}
										/>
									</span>
								) : null}
							</Link>
						</li>
					))}
				</ul>
			)}
			{source ? (
				<p className="mt-2 border-t border-line pt-2 text-[12px] leading-snug text-muted">
					{source}
				</p>
			) : null}
		</section>
	);
}

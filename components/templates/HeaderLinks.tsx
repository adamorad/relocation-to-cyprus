import Link from "next/link";

export type HeaderLink = { label: string; href: string };

/**
 * Short "start with" list under a hub band intro, two columns of link rows.
 * Fills the left column beside a HeaderFigures panel so the band has no
 * empty block under the intro on wide screens.
 */
export function HeaderLinks({
	title,
	links,
}: {
	title: string;
	links: ReadonlyArray<HeaderLink>;
}) {
	return (
		<nav aria-label={title} className="w-full max-w-2xl">
			<p className="text-[13px] font-bold uppercase tracking-[0.14em] text-primary">
				{title}
			</p>
			<ul className="mt-2 grid sm:grid-cols-2 sm:gap-x-6">
				{links.map((l) => (
					<li key={l.href} className="border-t border-ink/10">
						<Link
							href={l.href}
							className="group -mx-2 flex min-h-11 items-center justify-between gap-3 rounded-md px-2 py-2.5 text-[15px] font-semibold leading-snug text-ink hover:bg-white/70"
						>
							<span className="underline-offset-4 group-hover:underline">
								{l.label}
							</span>
							<span
								aria-hidden="true"
								className="text-primary transition-transform group-hover:translate-x-0.5"
							>
								&rarr;
							</span>
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}

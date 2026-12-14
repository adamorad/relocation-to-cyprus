import Link from "next/link";
import type { HomeStep } from "@/lib/home-steps";

type Props = {
	id: string;
	heading: string;
	subtitle?: string;
	steps: ReadonlyArray<HomeStep>;
	className?: string;
};

/**
 * Numbered steps with a "when" badge: a list on phones and tablets, one
 * row of columns on desktop. Uses the home page rc-step styles.
 */
export function StepStrip({ id, heading, subtitle, steps, className }: Props) {
	const titleId = `${id}-title`;
	return (
		<section aria-labelledby={titleId} className={className}>
			<div className="mb-5 md:mb-6 md:flex md:items-end md:justify-between md:gap-8">
				<h2
					id={titleId}
					className="text-balance text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink"
				>
					{heading}
				</h2>
				{subtitle ? (
					<p className="mt-2 max-w-[52ch] text-base leading-normal text-muted md:mt-0">
						{subtitle}
					</p>
				) : null}
			</div>
			<ol className="rc-steps border-t border-ink desk:grid desk:grid-cols-5 desk:border-b desk:border-b-line">
				{steps.map((s, i) => (
					<li
						key={s.href}
						className="desk:border-l desk:border-line desk:first:border-l-0"
						style={{ "--d": `${i * 40}ms` } as React.CSSProperties}
					>
						<Link
							href={s.href}
							className="rc-step group grid min-h-11 grid-cols-[44px_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1.5 border-b border-line px-1 py-4 text-ink md:grid-cols-[56px_minmax(0,1fr)_auto] md:gap-x-4 md:py-5 desk:flex desk:h-full desk:flex-col desk:items-start desk:gap-2 desk:border-b-0 desk:px-4"
						>
							<span
								aria-hidden="true"
								className="rc-step-num text-[26px] font-extrabold tracking-[-0.02em] md:text-[30px]"
							>
								{String(i + 1).padStart(2, "0")}
							</span>
							<span className="min-w-0">
								<span className="rc-step-title text-[17px] font-bold leading-snug md:text-[19px] desk:text-[17px]">
									{s.title}
								</span>
								<span className="mt-1 block text-[15px] leading-normal text-muted">
									{s.note}
								</span>
							</span>
							<span className="col-start-2 justify-self-start whitespace-nowrap rounded-full bg-sky px-3 py-1 text-[13px] font-bold text-primary-hover md:col-start-3 desk:mt-auto">
								{s.when}
							</span>
						</Link>
					</li>
				))}
			</ol>
		</section>
	);
}

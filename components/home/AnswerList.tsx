import Link from "next/link";
import { Arrow } from "@/components/home/Arrow";
import type { HomeAnswer } from "@/lib/home-steps";

type Props = {
	id: string;
	heading: string;
	subtitle?: string;
	rows: ReadonlyArray<HomeAnswer>;
	/** Classes for the outer section (spacing and width). */
	className?: string;
};

/** "Straight answers" rows: question, big one-line answer, detail, source, arrow. */
export function AnswerList({ id, heading, subtitle, rows, className }: Props) {
	const titleId = `${id}-title`;
	return (
		<section aria-labelledby={titleId} className={className}>
			<div className="mb-6 md:mb-8 md:flex md:items-end md:justify-between md:gap-8">
				<h2
					id={titleId}
					className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink"
				>
					{heading}
				</h2>
				{subtitle ? (
					<p className="mt-2 max-w-[52ch] text-base leading-normal text-muted md:mt-0">
						{subtitle}
					</p>
				) : null}
			</div>
			<ul className="border-t border-ink">
				{rows.map((a) => (
					<li key={a.href}>
						<Link
							href={a.href}
							className="rc-answer group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-line px-1 py-5 text-ink md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.8fr)_24px] md:gap-x-8"
						>
							<span className="col-span-2 text-[17px] font-bold leading-snug md:col-span-1 md:text-lg">
								{a.question}
							</span>
							<span className="min-w-0">
								<span className="rc-answer-big block text-[30px] font-extrabold leading-none tracking-[-0.03em] text-primary-hover md:text-[40px]">
									{a.answer}
								</span>
								<span className="mt-1.5 block text-[15px] leading-snug text-muted">
									{a.detail}
								</span>
							</span>
							<span className="hidden text-sm leading-snug text-muted md:block">
								<span className="block font-bold text-ink">Source</span>
								{a.source}
							</span>
							<span className="rc-answer-go flex h-10 w-10 items-center justify-center self-center rounded-full bg-sky text-ink md:h-6 md:w-6 md:bg-transparent">
								<Arrow />
							</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}

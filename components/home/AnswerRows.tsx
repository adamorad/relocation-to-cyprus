import Link from "next/link";
import { Arrow } from "@/components/home/Arrow";
import {
	HOME_ANSWERS,
	HOME_ANSWERS_HEADING,
	HOME_ANSWERS_SUBTITLE,
} from "@/lib/home-steps";

export function AnswerRows() {
	return (
		<section
			aria-labelledby="answers-title"
			className="rc-defer mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14"
		>
			<div className="mb-6 md:mb-8 md:flex md:items-end md:justify-between md:gap-8">
				<h2
					id="answers-title"
					className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink"
				>
					{HOME_ANSWERS_HEADING}
				</h2>
				<p className="mt-2 max-w-[52ch] text-base leading-normal text-muted md:mt-0">
					{HOME_ANSWERS_SUBTITLE}
				</p>
			</div>
			<ul className="border-t border-ink">
				{HOME_ANSWERS.map((a) => (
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

import Link from "next/link";
import { Arrow } from "@/components/home/Arrow";
import { HOME_TOPICS, HOME_TOPICS_HEADING } from "@/lib/home-content";
import { topicFigure } from "@/lib/home-topic-figures";
import type { TopicSlug } from "@/lib/topics";

/**
 * Home topic cards, figure first: the topic's guide count, one headline figure
 * with its label, then the topic name as the link line.
 */
export function TopicGrid() {
	return (
		<section
			aria-labelledby="topics-title"
			className="mx-auto max-w-[1280px] px-5 pt-8 md:px-8"
		>
			<h2
				id="topics-title"
				className="mb-5 text-[clamp(26px,2.4vw,32px)] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink"
			>
				{HOME_TOPICS_HEADING}
			</h2>
			<ul className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 md:grid-cols-4">
				{HOME_TOPICS.map((t) => {
					const f = topicFigure(t.id as TopicSlug);
					return (
						<li key={t.id} className="flex">
							<Link
								href={t.href}
								className="rc-card group flex w-full flex-col rounded-card border border-line bg-white p-4 text-ink shadow-rc md:p-5"
							>
								<span className="text-[13px] font-semibold text-muted">
									{f.guides} {f.guides === 1 ? "guide" : "guides"}
								</span>
								<span className="mt-2 text-[clamp(24px,2.2vw,30px)] font-extrabold leading-none tracking-[-0.02em] text-ink">
									{f.figure}
								</span>
								<span className="mb-4 mt-2 text-[15px] leading-snug text-muted">
									{f.label}
								</span>
								<span className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
									<span className="rc-card-title text-base font-bold leading-snug">
										{t.title}
									</span>
									<span className="rc-answer-go grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky">
										<Arrow />
									</span>
								</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</section>
	);
}

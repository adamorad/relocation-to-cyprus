"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Arrow } from "@/components/home/Arrow";
import {
	HOME_DEFAULT_STAGE,
	HOME_STAGES,
	HOME_STEPS_INTRO,
	type HomeStage,
} from "@/lib/home-steps";

type Props = { guideCount: number };

export function StepHero({ guideCount }: Props) {
	const [current, setCurrent] = useState<HomeStage["id"]>(HOME_DEFAULT_STAGE);
	const tabs = useRef<Array<HTMLButtonElement | null>>([]);
	const base = useId();
	const index = HOME_STAGES.findIndex((s) => s.id === current);
	const stage = HOME_STAGES[index];

	const onKey = (e: React.KeyboardEvent, i: number) => {
		const n = HOME_STAGES.length;
		const next =
			e.key === "ArrowRight"
				? (i + 1) % n
				: e.key === "ArrowLeft"
					? (i - 1 + n) % n
					: e.key === "Home"
						? 0
						: e.key === "End"
							? n - 1
							: -1;
		if (next < 0) return;
		e.preventDefault();
		setCurrent(HOME_STAGES[next].id);
		tabs.current[next]?.focus();
	};

	return (
		<section
			aria-labelledby="home-title"
			className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-6 pt-8 md:px-8 md:pt-12 desk:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] desk:gap-14 desk:pb-10"
		>
			<div>
				<h1
					id="home-title"
					className="max-w-[14ch] text-balance text-[clamp(38px,9vw,44px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink md:text-[clamp(44px,5.6vw,68px)] desk:leading-[1.04]"
				>
					{HOME_STEPS_INTRO.headline}
				</h1>
				<p className="mt-4 max-w-[34ch] text-lg leading-normal text-muted md:mt-5 md:text-[19px]">
					{HOME_STEPS_INTRO.lead}
				</p>
				<div
					role="tablist"
					aria-label={HOME_STEPS_INTRO.tabsLabel}
					className="rc-stage mt-6 grid w-full grid-cols-3 rounded-full bg-sky p-1.5 md:inline-grid md:w-auto"
					style={{ "--i": index } as React.CSSProperties}
				>
					<span aria-hidden="true" className="rc-stage-pill" />
					{HOME_STAGES.map((s, i) => (
						<button
							key={s.id}
							ref={(el) => {
								tabs.current[i] = el;
							}}
							type="button"
							role="tab"
							id={`${base}-tab-${s.id}`}
							aria-selected={s.id === current}
							aria-controls={`${base}-panel`}
							tabIndex={s.id === current ? 0 : -1}
							onClick={() => setCurrent(s.id)}
							onKeyDown={(e) => onKey(e, i)}
							className="rc-stage-tab relative z-10 min-h-11 rounded-full px-2 text-[15px] font-bold md:px-5"
						>
							{s.label}
						</button>
					))}
				</div>
				{/* biome-ignore lint/performance/noImgElement: static export, pre-sized WebP */}
				<img
					src="/images/topics/moving-here-800.webp"
					alt=""
					width={800}
					height={534}
					className="mt-6 hidden w-full max-w-[560px] desk:block"
				/>
			</div>

			<div
				id={`${base}-panel`}
				role="tabpanel"
				aria-labelledby={`${base}-tab-${current}`}
			>
				<h2 className="mb-2 text-[15px] font-bold text-muted">
					{stage.heading}
				</h2>
				<ol key={stage.id} className="rc-steps border-t border-line">
					{stage.steps.map((s, i) => (
						<li
							key={s.href}
							style={{ "--d": `${i * 40}ms` } as React.CSSProperties}
						>
							<Link
								href={s.href}
								className="rc-step group grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1.5 border-b border-line px-1 py-4 text-ink md:grid-cols-[56px_minmax(0,1fr)_auto] md:gap-x-4 md:py-5"
							>
								<span
									aria-hidden="true"
									className="rc-step-num text-[26px] font-extrabold tracking-[-0.02em] md:text-[30px]"
								>
									{String(i + 1).padStart(2, "0")}
								</span>
								<span className="min-w-0">
									<span className="rc-step-title text-[17px] font-bold leading-snug md:text-[19px]">
										{s.title}
									</span>
									<span className="mt-1 block text-[15px] leading-normal text-muted">
										{s.note}
									</span>
								</span>
								<span className="col-start-2 justify-self-start whitespace-nowrap rounded-full bg-sky px-3 py-1 text-[13px] font-bold text-primary-hover md:col-start-3">
									{s.when}
								</span>
							</Link>
						</li>
					))}
				</ol>
				<div className="mt-6 flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-5">
					<Link
						href={stage.cta.href}
						className="rc-btn inline-flex min-h-12 items-center gap-2 rounded-field bg-ink px-6 text-base font-bold text-white"
					>
						{stage.cta.label}
						<Arrow />
					</Link>
					<span className="text-sm text-muted">
						{guideCount} guides, each with its sources
					</span>
				</div>
			</div>
		</section>
	);
}

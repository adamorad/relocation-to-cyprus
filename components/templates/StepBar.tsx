import Link from "next/link";
import { Arrow } from "@/components/home/Arrow";
import type { HomeStep } from "@/lib/home-steps";
import { StepBarScroll } from "./StepBarScroll";

type Props = {
	/** The ordered steps this page belongs to (or the ones to start with). */
	steps: ReadonlyArray<HomeStep>;
	/** This page's href; when it is one of `steps` it is marked as current. */
	current: string;
	/** Name of the sequence, e.g. "First 30 days". */
	label: string;
	/** Line shown when this page is not one of the steps. */
	fallbackLabel?: string;
	className?: string;
};

/**
 * Compact numbered strip that places a guide or directory inside the home
 * page's ordered steps: "Step 03 of 5", the five numbers as links, and the
 * next step. Off-sequence pages get the same strip as a "start here" list.
 */
export function StepBar({
	steps,
	current,
	label,
	fallbackLabel = "New here? Start with these five",
	className = "",
}: Props) {
	const at = steps.findIndex((s) => s.href === current);
	const next = at >= 0 ? steps[at + 1] : steps[0];
	const num = (i: number) => String(i + 1).padStart(2, "0");
	return (
		<nav
			aria-label={
				at >= 0 ? `${label}: step ${at + 1} of ${steps.length}` : label
			}
			data-pagefind-ignore
			className={`rc-stepbar rounded-card border border-line bg-sky px-4 py-4 md:px-5 ${className}`}
		>
			<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
				<p className="text-[15px] font-bold text-ink">
					{at >= 0 ? (
						<>
							Step {num(at)} of {steps.length}
							<span className="font-normal text-muted"> in {label}</span>
						</>
					) : (
						fallbackLabel
					)}
				</p>
				{at >= 0 && steps[at].when ? (
					<span className="rounded-full bg-white px-3 py-1 text-[13px] font-bold text-primary-hover">
						{steps[at].when}
					</span>
				) : null}
			</div>
			<ol
				data-stepbar-row
				className="-mx-4 mt-3 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 md:pb-0"
			>
				{steps.map((s, i) => {
					const here = i === at;
					const body = (
						<>
							<span
								aria-hidden="true"
								className={`text-[20px] font-extrabold leading-none tracking-[-0.02em] ${here ? "" : "rc-step-num group-hover:[-webkit-text-stroke:0] group-hover:text-white"}`}
							>
								{num(i)}
							</span>
							<span className="whitespace-nowrap text-[13px] font-semibold leading-snug md:whitespace-normal">
								{s.short ?? s.title}
							</span>
						</>
					);
					const box =
						"rc-stepbar-item flex h-full min-h-11 flex-col gap-1 rounded-md border px-3 py-2";
					return (
						<li
							key={s.href}
							className="min-w-[7.5rem] shrink-0 snap-start md:min-w-0 md:shrink"
						>
							{here ? (
								<div
									aria-current="step"
									title={s.title}
									className={`${box} border-ink bg-ink text-white`}
								>
									{body}
								</div>
							) : (
								<Link
									href={s.href}
									title={s.title}
									className={`${box} group border-line bg-white text-ink transition-colors duration-150 hover:border-primary hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white`}
								>
									{body}
								</Link>
							)}
						</li>
					);
				})}
			</ol>
			{at > 0 ? <StepBarScroll /> : null}
			{next ? (
				<Link
					href={next.href}
					className="rc-answer group mt-3 flex min-h-11 items-center justify-between gap-3 rounded-md px-2 py-2 text-[15px] font-semibold text-ink"
				>
					<span className="min-w-0">
						<span className="text-muted">
							{at >= 0 ? "Next: " : "Step 01: "}
						</span>
						{next.title}
					</span>
					<span className="rc-answer-go grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white">
						<Arrow />
					</span>
				</Link>
			) : null}
		</nav>
	);
}

import Link from "next/link";
import { Arrow } from "@/components/home/Arrow";
import type { HomeStep } from "@/lib/home-steps";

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
			<ol className="mt-3 grid grid-cols-5 gap-2">
				{steps.map((s, i) => {
					const here = i === at;
					return (
						<li key={s.href} className="min-w-0">
							<Link
								href={s.href}
								aria-current={here ? "step" : undefined}
								title={s.title}
								className={`rc-stepbar-item group flex h-full min-h-11 flex-col gap-1 rounded-md border px-2 py-2 transition-colors duration-150 md:px-3 ${
									here
										? "border-ink bg-ink text-white"
										: "border-line bg-white text-ink hover:border-primary hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white"
								}`}
							>
								<span
									aria-hidden="true"
									className={`text-[20px] font-extrabold leading-none tracking-[-0.02em] ${here ? "" : "rc-step-num group-hover:[-webkit-text-stroke:0] group-hover:text-white"}`}
								>
									{num(i)}
								</span>
								<span className="hidden text-[13px] font-semibold leading-snug md:block">
									{s.short ?? s.title}
								</span>
								<span className="sr-only md:hidden">{s.title}</span>
							</Link>
						</li>
					);
				})}
			</ol>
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

export type QuickAnswer = {
	question: string;
	answer: string;
	detail?: string;
	source: string;
};

/**
 * "Straight answers" in a header aside: each question with its big one-line
 * answer and where it comes from. Facts must already be stated on the page.
 */
export function QuickAnswers({
	heading = "Straight answers",
	rows,
}: {
	heading?: string;
	rows: ReadonlyArray<QuickAnswer>;
}) {
	return (
		<section
			aria-label={heading}
			className="rounded-card border border-line bg-white p-5"
		>
			<p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
				{heading}
			</p>
			<dl className="mt-2 divide-y divide-line">
				{rows.map((r) => (
					<div key={r.question} className="py-3 last:pb-0">
						<dt className="text-[15px] font-bold leading-snug text-ink">
							{r.question}
						</dt>
						<dd className="mt-1">
							<span className="block text-[28px] font-extrabold leading-none tracking-[-0.03em] text-primary-hover">
								{r.answer}
							</span>
							{r.detail ? (
								<span className="mt-1 block text-sm leading-snug text-muted">
									{r.detail}
								</span>
							) : null}
							<span className="mt-1 block text-[13px] text-muted">
								Source: {r.source}
							</span>
						</dd>
					</div>
				))}
			</dl>
		</section>
	);
}

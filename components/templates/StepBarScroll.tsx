"use client";

import { useEffect, useRef } from "react";

/**
 * On phones the step strip is a scroll row: bring the current step into view
 * on load (no animation, the page is still settling), and mark the row
 * `data-more` while steps are hidden off its right edge so CSS fades that
 * edge as a scroll cue. Renders an empty marker right after the row and
 * finds it as its previous sibling.
 */
export function StepBarScroll() {
	const ref = useRef<HTMLSpanElement>(null);
	useEffect(() => {
		const row = ref.current?.previousElementSibling as HTMLElement | null;
		if (!row) return;
		const mark = () => {
			const more = row.scrollLeft + row.clientWidth < row.scrollWidth - 2;
			row.toggleAttribute("data-more", more);
		};
		const here = row.querySelector<HTMLElement>('[aria-current="step"]');
		if (here && row.scrollWidth > row.clientWidth + 1)
			row.scrollLeft =
				here.getBoundingClientRect().left -
				row.getBoundingClientRect().left -
				16;
		mark();
		row.addEventListener("scroll", mark, { passive: true });
		window.addEventListener("resize", mark);
		return () => {
			row.removeEventListener("scroll", mark);
			window.removeEventListener("resize", mark);
		};
	}, []);
	return <span ref={ref} hidden />;
}

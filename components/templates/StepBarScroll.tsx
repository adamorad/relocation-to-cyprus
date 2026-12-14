"use client";

import { useEffect, useRef } from "react";

/**
 * On phones the step strip is a scroll row: bring the current step into view
 * on load (no animation, the page is still settling). Renders an empty marker
 * right after the row and finds it as its previous sibling.
 */
export function StepBarScroll() {
	const ref = useRef<HTMLSpanElement>(null);
	useEffect(() => {
		const row = ref.current?.previousElementSibling as HTMLElement | null;
		const here = row?.querySelector<HTMLElement>('[aria-current="step"]');
		if (!row || !here || row.scrollWidth <= row.clientWidth + 1) return;
		row.scrollLeft =
			here.getBoundingClientRect().left - row.getBoundingClientRect().left - 16;
	}, []);
	return <span ref={ref} hidden />;
}

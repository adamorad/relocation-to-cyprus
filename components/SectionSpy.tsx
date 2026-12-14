"use client";

import { useEffect } from "react";

/**
 * Marks the link to the section being read with aria-current="location" in
 * the nav labelled `navLabel` (its links are #id anchors). The current
 * section is the last one whose top has passed the upper 45% of the
 * screen. With `unlinkCurrent` the marked link also loses its href while it
 * is current (a plain label, no hover), unless it has focus. Styles:
 * globals.css, "Current section".
 */
export function SectionSpy({
	navLabel,
	unlinkCurrent = false,
}: {
	navLabel: string;
	unlinkCurrent?: boolean;
}) {
	useEffect(() => {
		const nav = document.querySelector<HTMLElement>(
			`nav[aria-label="${navLabel}"]`,
		);
		if (!nav) return;
		const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
		const hrefs = links.map((a) => a.getAttribute("href") ?? "");
		const targets = links
			.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
			.filter((el): el is HTMLElement => !!el);
		if (targets.length === 0) return;
		let current: string | null = null;
		const mark = () => {
			const line = window.innerHeight * 0.45;
			let id: string | null = null;
			for (const el of targets) {
				if (el.getBoundingClientRect().top <= line) id = el.id;
				else break;
			}
			// At the very bottom the last section counts as read.
			if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 2
			) {
				id = targets[targets.length - 1].id;
			}
			if (id === current) return;
			current = id;
			links.forEach((a, i) => {
				const here = !!id && decodeURIComponent(hrefs[i]) === `#${id}`;
				if (unlinkCurrent) {
					if (here && document.activeElement !== a) a.removeAttribute("href");
					else a.setAttribute("href", hrefs[i]);
				}
				if (here) {
					a.setAttribute("aria-current", "location");
					// Keep the marked link in view in a scrolling rail.
					const rail = a.closest("ul, ol")?.parentElement;
					if (rail && rail.scrollWidth > rail.clientWidth + 1) {
						rail.scrollTo({
							left:
								rail.scrollLeft +
								a.getBoundingClientRect().left -
								rail.getBoundingClientRect().left -
								16,
							behavior: "smooth",
						});
					}
				} else a.removeAttribute("aria-current");
			});
		};
		// Sections cross the line only as they pass it, so a handful of
		// observer thresholds trigger the cheap check instead of every scroll.
		const io = new IntersectionObserver(mark, {
			rootMargin: "0px 0px -55% 0px",
		});
		for (const el of targets) io.observe(el);
		window.addEventListener("scroll", onEnd, { passive: true });
		function onEnd() {
			if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 2
			)
				mark();
		}
		mark();
		return () => {
			io.disconnect();
			window.removeEventListener("scroll", onEnd);
			links.forEach((a, i) => {
				a.setAttribute("href", hrefs[i]);
			});
		};
	}, [navLabel, unlinkCurrent]);
	return null;
}

"use client";

import { useEffect } from "react";

/**
 * Marks the link to the section being read with aria-current="location" in
 * the nav labelled `navLabel` (its links are #id anchors). The current
 * section is the last one whose top has passed the upper quarter of the
 * screen. Styles: globals.css, "Current section".
 */
export function SectionSpy({ navLabel }: { navLabel: string }) {
	useEffect(() => {
		const nav = document.querySelector<HTMLElement>(
			`nav[aria-label="${navLabel}"]`,
		);
		if (!nav) return;
		const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
		const targets = links
			.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
			.filter((el): el is HTMLElement => !!el);
		if (targets.length === 0) return;
		let current: string | null = null;
		const mark = () => {
			const line = window.innerHeight * 0.25;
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
			for (const a of links) {
				if (id && a.hash === `#${id}`) {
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
			}
		};
		// Sections cross the line only as they pass it, so a handful of
		// observer thresholds trigger the cheap check instead of every scroll.
		const io = new IntersectionObserver(mark, {
			rootMargin: "0px 0px -75% 0px",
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
		};
	}, [navLabel]);
	return null;
}

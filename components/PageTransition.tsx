"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Page changes: internal link clicks are caught before next/link handles them.
 * The old page slides out and fades at once (.rc-leaving), then the client
 * navigation runs inside document.startViewTransition, resolved once the new
 * path renders, and the new page rises in (CSS in globals.css, "Page
 * transition"). Without the API, app/template.tsx eases the new page in.
 * With reduced motion, next/link navigates as usual.
 */
/** Matches the .rc-leaving transition in globals.css. */
const LEAVE_MS = 260;

export function PageTransition() {
	const router = useRouter();
	const pathname = usePathname();
	const pending = useRef<(() => void) | null>(null);

	useEffect(() => {
		if (pathname && pending.current) {
			pending.current();
			pending.current = null;
		}
	}, [pathname]);

	useEffect(() => {
		const onClick = (e: MouseEvent) => {
			if (
				e.defaultPrevented ||
				e.button !== 0 ||
				e.metaKey ||
				e.ctrlKey ||
				e.shiftKey ||
				e.altKey ||
				matchMedia("(prefers-reduced-motion: reduce)").matches
			)
				return;
			const a = (e.target as Element | null)?.closest?.("a");
			if (
				!a ||
				(a.target && a.target !== "_self") ||
				a.hasAttribute("download")
			)
				return;
			const url = new URL(a.href, location.href);
			if (
				url.origin !== location.origin ||
				url.pathname === location.pathname ||
				/\.[a-z0-9]{2,5}$/i.test(url.pathname)
			)
				return;
			e.preventDefault();
			const href = url.pathname + url.search + url.hash;
			const root = document.documentElement;
			// The old page starts leaving at once (CSS on .rc-leaving), while the
			// next page's data loads; then the new page rises in.
			router.prefetch(href);
			root.classList.add("rc-leaving");
			setTimeout(() => {
				const go = () =>
					new Promise<void>((resolve) => {
						const done = () => {
							clearTimeout(timer);
							root.classList.remove("rc-leaving");
							resolve();
						};
						const timer = setTimeout(done, 2500);
						// No requestAnimationFrame here: rendering is paused until this resolves.
						pending.current = done;
						router.push(href);
					});
				if ("startViewTransition" in document) document.startViewTransition(go);
				else void go();
			}, LEAVE_MS);
		};
		document.addEventListener("click", onClick, true);
		return () => document.removeEventListener("click", onClick, true);
	}, [router]);

	return null;
}

"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Page changes: internal link clicks are caught before next/link handles them
 * and the client navigation runs inside document.startViewTransition,
 * resolved once the new path renders. The old page stays on screen until the
 * new one is ready, then the old page fades out and the new one fades in (CSS in globals.css, "Page
 * transition"), so there is never a blank frame. Without the API,
 * app/template.tsx eases the new page in. With reduced motion, next/link
 * navigates as usual.
 */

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
			router.prefetch(href);
			const go = () =>
				new Promise<void>((resolve) => {
					const done = () => {
						clearTimeout(timer);
						resolve();
					};
					const timer = setTimeout(done, 2500);
					// No requestAnimationFrame here: rendering is paused until this resolves.
					pending.current = done;
					router.push(href);
				});
			if ("startViewTransition" in document) document.startViewTransition(go);
			else void go();
		};
		document.addEventListener("click", onClick, true);
		return () => document.removeEventListener("click", onClick, true);
	}, [router]);

	return null;
}

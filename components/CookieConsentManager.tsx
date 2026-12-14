"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

type Consent = "accepted" | "declined" | null;

const STORAGE_KEY = "realcy_consent";

export function CookieConsentManager({
	gaId,
	pixelId,
}: {
	gaId: string;
	pixelId: string;
}) {
	const [consent, setConsent] = useState<Consent>(null);
	const [visible, setVisible] = useState(false);
	// After scrolling without a choice (~600px on phones, ~400px on desktop)
	// the bar hides; "Cookie settings" in the footer reopens it.
	const [collapsed, setCollapsed] = useState(false);
	// Phones: the bar waits for the first scroll, so it never covers the
	// first screen (the home page steps sit at its bottom edge).
	const [waiting, setWaiting] = useState(false);

	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY) as Consent;
		setConsent(stored);
		setVisible(!stored);
		if (stored || window.matchMedia("(min-width: 768px)").matches) return;
		setWaiting(true);
		const onScroll = () => {
			if (window.scrollY < 40) return;
			setWaiting(false);
			window.removeEventListener("scroll", onScroll);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		const reopen = () => {
			setWaiting(false);
			setVisible(true);
			setCollapsed(false);
		};
		window.addEventListener("realcy:cookies", reopen);
		return () => window.removeEventListener("realcy:cookies", reopen);
	}, []);

	useEffect(() => {
		if (!visible || collapsed || waiting) return;
		const start = window.scrollY;
		const limit = window.matchMedia("(min-width: 768px)").matches ? 400 : 600;
		const onScroll = () => {
			if (Math.abs(window.scrollY - start) > limit) setCollapsed(true);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [visible, collapsed, waiting]);

	// While the bar shows, the page gets matching bottom padding (globals.css)
	// so the bar never covers the last lines of content.
	const showing = visible && !collapsed && !waiting;
	useEffect(() => {
		document.documentElement.classList.toggle("rc-cookie-open", showing);
		return () => document.documentElement.classList.remove("rc-cookie-open");
	}, [showing]);

	const accept = () => {
		localStorage.setItem(STORAGE_KEY, "accepted");
		setConsent("accepted");
		setVisible(false);
	};

	const decline = () => {
		localStorage.setItem(STORAGE_KEY, "declined");
		setConsent("declined");
		setVisible(false);
	};

	return (
		<>
			{consent === "accepted" && gaId && (
				<>
					<Script
						src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
						strategy="afterInteractive"
					/>
					<Script id="ga4-init" strategy="afterInteractive">
						{`window.dataLayer = window.dataLayer || [];
window.gtag = function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());
window.gtag('config', '${gaId}', { anonymize_ip: true });`}
					</Script>
				</>
			)}
			{/* Cookieless analytics: loads for every visitor; honours Do Not Track. */}
			<Script
				src="https://stackfollow-analytics.vercel.app/script.js"
				data-website-id="5546e3e2-cc20-4d1b-a535-02f3d0db2a1e"
				data-do-not-track="true"
				strategy="afterInteractive"
			/>
			{consent === "accepted" && pixelId && (
				<Script id="meta-pixel" strategy="afterInteractive">
					{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixelId}');fbq('track','PageView');`}
				</Script>
			)}
			{visible && (
				<section
					data-pagefind-ignore
					aria-label="Cookie consent"
					className={`rc-cookie-bar fixed bottom-0 left-0 right-0 z-50 border-t border-white/15 bg-ink ${collapsed || waiting ? "hidden" : ""}`}
				>
					<div className="mx-auto flex min-h-14 max-w-[1280px] items-center gap-2 px-3 py-1.5 md:gap-6 md:px-8">
						<p className="min-w-0 flex-1 text-xs leading-tight text-white/85 md:text-sm">
							Cookies for analytics and ads.{" "}
							{/* Inline padding widens the tap area to ~44px without growing the line. */}
							<Link
								href="/privacy/"
								className="rounded py-3.5 underline underline-offset-2 hover:text-white hover:decoration-2 focus-visible:text-white focus-visible:decoration-2"
							>
								Privacy
							</Link>
						</p>
						<div className="flex flex-shrink-0 gap-1.5">
							<button
								type="button"
								onClick={decline}
								className="rc-cookie-btn min-h-11 rounded border border-white/40 px-3 text-xs text-white/85 transition-colors hover:border-white hover:text-white"
							>
								Decline
							</button>
							<button
								type="button"
								onClick={accept}
								className="rc-cookie-btn min-h-11 rounded bg-white px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-sky-strong"
							>
								Accept
							</button>
						</div>
					</div>
				</section>
			)}
		</>
	);
}

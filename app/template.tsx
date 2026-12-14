"use client";

import { useEffect, useState } from "react";

/** Set after the first page has rendered, so only page changes animate. */
let navigated = false;

/** Re-mounts on every navigation: the first load paints at once, later pages ease in (fallback for browsers without View Transitions). */
export default function Template({ children }: { children: React.ReactNode }) {
	// Browsers with View Transitions animate page changes in PageTransition.
	const [animate] = useState(
		() =>
			navigated &&
			typeof document !== "undefined" &&
			!("startViewTransition" in document),
	);
	useEffect(() => {
		navigated = true;
	}, []);
	return (
		<div className={animate ? "rc-page rc-page-enter" : "rc-page"}>
			{children}
		</div>
	);
}

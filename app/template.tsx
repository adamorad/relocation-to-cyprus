"use client";

import { useEffect, useState } from "react";

/** Set after the first page has rendered, so only page changes animate. */
let navigated = false;

/** Re-mounts on every navigation: the first load paints at once, later pages ease in. */
export default function Template({ children }: { children: React.ReactNode }) {
	const [animate] = useState(() => navigated);
	useEffect(() => {
		navigated = true;
	}, []);
	return (
		<div className={animate ? "rc-page-enter" : undefined}>{children}</div>
	);
}

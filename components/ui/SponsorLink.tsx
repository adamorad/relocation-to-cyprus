"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * The outbound link of a live sponsor unit (SponsorSlot). Client only so it
 * can fire the GA4 `sponsor_click` event; everything inside stays server
 * rendered.
 */
export function SponsorLink({
	href,
	spot,
	placement,
	sponsor,
	action,
	className,
	children,
}: {
	href: string;
	spot: string;
	placement: string;
	sponsor: string;
	/** Which button was pressed, when a unit has several. */
	action?: string;
	className: string;
	children: ReactNode;
}) {
	return (
		<a
			href={href}
			target={href.startsWith("http") ? "_blank" : undefined}
			rel="sponsored noopener noreferrer"
			data-pagefind-ignore
			data-sponsor-spot={spot}
			className={className}
			onClick={() =>
				trackEvent("sponsor_click", {
					spot,
					sponsor,
					placement,
					...(action ? { action } : {}),
				})
			}
		>
			{children}
		</a>
	);
}

import Image from "next/image";
import { SponsorLink } from "./SponsorLink";

export type SponsorUnit = {
	/** "featured" reads "Recommended by RealCy" (marked Sponsored), "sponsored" reads "Sponsored by". */
	kind: "featured" | "sponsored";
	name: string;
	href: string;
	text?: string;
	logo?: { src: string; alt: string };
	/** Extra contact buttons on a featured unit. */
	phone?: string;
	whatsapp?: string;
	email?: string;
};

/** Where a unit sits; sent as `spot` with the GA4 `sponsor_click` event. */
export type SponsorSpot = "directory" | "guide" | "topic";

const BASE = "rounded-card border border-line bg-white p-4 text-ink shadow-rc";
const MAIN_BUTTON =
	"flex min-h-12 items-center justify-center rounded-xl bg-coral px-6 py-2.5 text-base font-bold text-ink";
const SIDE_BUTTON =
	"flex min-h-11 flex-1 items-center justify-center rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink";

/**
 * Native sponsor unit sold on /advertise/ (data: lib/sponsors.ts). Renders
 * nothing without data. `preview` renders the same unit as a non-link
 * mock-up (used on /advertise/ to show what buyers get).
 */
export function SponsorSlot({
	sponsor,
	spot,
	placement = "",
	preview = false,
	className = "",
}: {
	sponsor?: SponsorUnit | null;
	spot: SponsorSpot;
	/** The page's slug (directory, guide or topic), sent with the click event. */
	placement?: string;
	preview?: boolean;
	className?: string;
}) {
	if (!sponsor) return null;
	if (sponsor.kind === "featured") {
		return (
			<FeaturedUnit
				sponsor={sponsor}
				spot={spot}
				placement={placement}
				preview={preview}
				className={className}
			/>
		);
	}
	const cls = `${BASE} flex items-center gap-4 ${className}`;
	if (preview) {
		return (
			<div data-pagefind-ignore className={cls}>
				<SlotBody sponsor={sponsor} />
			</div>
		);
	}
	return (
		<SponsorLink
			href={sponsor.href}
			spot={spot}
			placement={placement}
			sponsor={sponsor.name}
			className={`${cls} transition-colors hover:bg-sky`}
		>
			<SlotBody sponsor={sponsor} />
		</SponsorLink>
	);
}

function FeaturedUnit({
	sponsor,
	spot,
	placement,
	preview,
	className,
}: {
	sponsor: SponsorUnit;
	spot: SponsorSpot;
	placement: string;
	preview: boolean;
	className: string;
}) {
	const action = (href: string, label: string, cls: string) =>
		preview ? (
			<span className={cls}>{label}</span>
		) : (
			<SponsorLink
				href={href}
				spot={spot}
				placement={placement}
				sponsor={sponsor.name}
				action={label}
				className={`${cls} transition-opacity hover:opacity-80`}
			>
				{label}
			</SponsorLink>
		);
	const digits = (v: string) => v.replace(/[^+\d]/g, "");
	return (
		<div data-pagefind-ignore className={`${BASE} ${className}`}>
			<p className="flex flex-wrap items-center justify-between gap-2">
				<span className="text-sm font-bold text-primary-hover">
					Recommended by RealCy
				</span>
				<span className="text-xs text-muted">Sponsored</span>
			</p>
			{sponsor.logo ? (
				<Image
					src={sponsor.logo.src}
					alt={sponsor.logo.alt}
					width={320}
					height={168}
					className="mt-4 h-auto max-h-24 w-auto max-w-full object-contain"
				/>
			) : null}
			<p className="mt-3 text-lg font-bold leading-snug">{sponsor.name}</p>
			{sponsor.text ? (
				<p className="mt-1 text-base leading-snug text-muted">{sponsor.text}</p>
			) : null}
			<div className="mt-4 flex flex-col gap-2 sm:max-w-md">
				{action(sponsor.href, "Visit website", MAIN_BUTTON)}
				<div className="flex gap-2">
					{sponsor.phone
						? action(`tel:${digits(sponsor.phone)}`, "Call", SIDE_BUTTON)
						: null}
					{sponsor.whatsapp
						? action(
								`https://wa.me/${digits(sponsor.whatsapp).replace("+", "")}`,
								"WhatsApp",
								SIDE_BUTTON,
							)
						: null}
					{sponsor.email
						? action(`mailto:${sponsor.email}`, "Email", SIDE_BUTTON)
						: null}
				</div>
			</div>
		</div>
	);
}

function SlotBody({ sponsor }: { sponsor: SponsorUnit }) {
	return (
		<>
			{sponsor.logo ? (
				<Image
					src={sponsor.logo.src}
					alt={sponsor.logo.alt}
					width={48}
					height={48}
					className="h-12 w-12 shrink-0 rounded-field object-contain"
				/>
			) : null}
			<span className="min-w-0">
				<span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted">
					Sponsored by
				</span>
				<span className="mt-1 block text-base font-bold">{sponsor.name}</span>
				{sponsor.text ? (
					<span className="block text-base leading-snug text-muted">
						{sponsor.text}
					</span>
				) : null}
			</span>
		</>
	);
}

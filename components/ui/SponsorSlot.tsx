import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { SponsorLink } from "./SponsorLink";

export type SponsorUnit = {
	/** "featured" reads "Recommended by RealCy" (marked Sponsored), "sponsored" reads "Sponsored by". */
	kind: "featured" | "sponsored";
	name: string;
	href: string;
	text?: string;
	/** `stacked` gives a near-square logo a taller box on a featured unit. */
	logo?: { src: string; alt: string; stacked?: boolean };
	/** Extra contact buttons on a featured unit. */
	phone?: string;
	whatsapp?: string;
	email?: string;
};

/** Where a unit sits; sent as `spot` with the GA4 `sponsor_click` event. */
export type SponsorSpot = "directory" | "guide" | "topic";

const BASE = "rounded-card border border-line bg-white p-4 text-ink shadow-rc";
const MAIN_BUTTON =
	"flex min-h-12 items-center justify-center gap-2 rounded-xl bg-coral px-6 py-2.5 text-base font-bold text-ink transition-[filter] hover:brightness-95";
/** One quiet segment of the contact bar; the coral button is the only colour. */
const SIDE_BUTTON =
	"flex min-h-12 items-center justify-center gap-1.5 px-1 text-sm font-semibold text-ink transition-colors hover:bg-sky focus-visible:-outline-offset-2";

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
	const action = (
		href: string,
		label: string,
		cls: string,
		Icon: typeof Phone,
		trailing = false,
	) => {
		const body = (
			<>
				{trailing ? null : (
					<Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
				)}
				{label}
				{trailing ? <Icon aria-hidden="true" className="h-5 w-5" /> : null}
			</>
		);
		return preview ? (
			<span className={cls}>{body}</span>
		) : (
			<SponsorLink
				href={href}
				spot={spot}
				placement={placement}
				sponsor={sponsor.name}
				action={label}
				className={cls}
			>
				{body}
			</SponsorLink>
		);
	};
	const digits = (v: string) => v.replace(/[^+\d]/g, "");
	return (
		<div data-pagefind-ignore className={`${BASE} ${className}`}>
			<p className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
				<span className="text-sm font-bold text-ink">
					Recommended by RealCy
				</span>
				<span className="text-xs text-muted">Sponsored</span>
			</p>
			<div className="lg:mt-4 lg:flex lg:items-center lg:gap-8">
				{sponsor.logo ? (
					<div
						className={`relative mx-auto mt-4 ${sponsor.logo.stacked ? "h-40" : "h-24"} w-full max-w-72 lg:mx-0 lg:mt-0 lg:w-60 lg:shrink-0`}
					>
						<Image
							src={sponsor.logo.src}
							alt={sponsor.logo.alt}
							fill
							sizes="288px"
							className="object-contain object-center"
						/>
					</div>
				) : null}
				<div className="mt-3 text-center lg:mt-0 lg:flex-1 lg:text-left">
					<p className="text-lg font-bold leading-snug">{sponsor.name}</p>
					{sponsor.text ? (
						<p className="mt-1 text-base leading-snug text-muted">
							{sponsor.text}
						</p>
					) : null}
				</div>
				<div className="mx-auto mt-4 flex flex-col gap-2 sm:max-w-md lg:mx-0 lg:mt-0 lg:w-80 lg:shrink-0">
					{action(
						sponsor.href,
						"Visit website",
						MAIN_BUTTON,
						ArrowUpRight,
						true,
					)}
					{sponsor.phone || sponsor.whatsapp || sponsor.email ? (
						<div className="grid auto-cols-fr grid-flow-col divide-x divide-line overflow-hidden rounded-xl border border-line">
							{sponsor.phone
								? action(
										`tel:${digits(sponsor.phone)}`,
										"Call",
										SIDE_BUTTON,
										Phone,
									)
								: null}
							{sponsor.whatsapp
								? action(
										`https://wa.me/${digits(sponsor.whatsapp).replace("+", "")}`,
										"WhatsApp",
										SIDE_BUTTON,
										MessageCircle,
									)
								: null}
							{sponsor.email
								? action(`mailto:${sponsor.email}`, "Email", SIDE_BUTTON, Mail)
								: null}
						</div>
					) : null}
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

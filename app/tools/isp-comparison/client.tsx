"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { ChipGroup } from "@/components/ui/Chip";
import { DataTable } from "@/components/ui/DataTable";

type BroadbandISP = {
	name: string;
	type: "fibre" | "cable";
	checkerUrl: string;
	/** Average download, Mbps, Speedchecker Jan to Apr 2025 (all plans). */
	downloadMbps: number;
	notes: string;
	website: string;
};

type MobileCarrier = {
	name: string;
	notes: string;
	website: string;
};

const BROADBAND: BroadbandISP[] = [
	{
		name: "Cyta",
		downloadMbps: 76.5,
		type: "fibre",
		checkerUrl: "https://www.cyta.com.cy/check-fiber-availability",
		notes:
			"State-owned incumbent. Sells fibre to the home from 200 Mbps to 2 Gbps, plus TV (Cytavision) and mobile. Has its own fibre availability checker. Cyta is a separate company from Epic.",
		website: "https://www.cyta.com.cy",
	},
	{
		name: "Epic",
		downloadMbps: 98.9,
		type: "fibre",
		checkerUrl: "https://www.epic.com.cy/en/page/EfoTinQQu/epic-fiber",
		notes:
			"Formerly MTN Cyprus, renamed Epic in 2019. Separate from Cyta. Sells fibre, mobile and TV, with bundle discounts if you take mobile as well.",
		website: "https://www.epic.com.cy",
	},
	{
		name: "Primetel",
		downloadMbps: 41.6,
		type: "fibre",
		checkerUrl: "https://order.primetel.com.cy/fixed/en",
		notes:
			"Sells fibre to the home and gives a discount to its mobile customers. Check availability at your specific address before signing.",
		website: "https://www.primetel.com.cy",
	},
	{
		name: "Cablenet",
		downloadMbps: 105.9,
		type: "cable",
		checkerUrl: "https://cablenet.com.cy/en/coverage/",
		notes:
			"Cable-based network (DOCSIS), so upload speeds are much lower than fibre. Also sells 5G mobile and TV. Has its own coverage checker.",
		website: "https://www.cablenet.com.cy",
	},
];

const MOBILE: MobileCarrier[] = [
	{
		name: "Cyta",
		notes:
			"Sells mobile alongside its home internet and TV. Cyta is not the same company as Epic (the former MTN Cyprus).",
		website: "https://www.cyta.com.cy",
	},
	{
		name: "Epic",
		notes:
			"Formerly MTN Cyprus, renamed Epic in 2019. Sells mobile plans and bundles them with fibre and TV.",
		website: "https://www.epic.com.cy",
	},
	{
		name: "Cablenet",
		notes: "Sells 5G mobile plans and TV as well as cable internet.",
		website: "https://www.cablenet.com.cy",
	},
	{
		name: "Primetel",
		notes: "Gives a discount on home internet to its mobile customers.",
		website: "https://www.primetel.com.cy",
	},
];

/** Upload by network type, from the providers' own plan pages. */
const UPLOAD_LABEL = {
	fibre: "60 to 250 Mbps",
	cable: "50 Mbps",
};
const UPLOAD_NOTE = {
	fibre: "200 Mbps to 1 Gbps plans",
	cable: "on the 1000M plan",
};

const SPEED_SOURCE = "https://observatory.medux.com/?p=4986";
const FASTEST = Math.max(...BROADBAND.map((b) => b.downloadMbps));

/** Site section heading (same scale as hub and guide H2s). */
const H2 =
	"text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink";

const TYPE_LABEL = {
	fibre: "Fibre (FTTH)",
	cable: "Cable",
};

export default function ISPComparisonPage() {
	const [tab, setTab] = useState<"broadband" | "mobile">("broadband");

	const providerLink = (name: string, website: string) => (
		<a
			href={website}
			target="_blank"
			rel="noopener noreferrer"
			className="-mx-1 inline-flex min-h-11 items-center rounded px-1 font-bold text-ink underline-offset-4 transition-colors hover:bg-sky hover:underline hover:decoration-2 focus-visible:bg-sky focus-visible:underline focus-visible:decoration-2"
		>
			{name}
		</a>
	);

	return (
		<>
			<ChipGroup
				label="Show"
				hideLabel
				options={[
					{ value: "broadband", label: "Home broadband" },
					{ value: "mobile", label: "Mobile" },
				]}
				value={tab}
				onChange={setTab}
			/>

			{tab === "broadband" && (
				<>
					<section
						aria-labelledby="isp-short"
						className="max-w-3xl rounded-card border border-line bg-sky px-5 py-5 md:px-6"
					>
						<h2
							id="isp-short"
							className="text-[13px] font-bold uppercase tracking-[0.14em] text-primary"
						>
							Short answer
						</h2>
						<p className="mt-2 text-[17px] leading-relaxed text-ink">
							Four companies sell home internet: Cyta, Epic and Primetel (fibre)
							and Cablenet (cable). Which network reaches your street matters
							more than price, so check your address first. Fibre uploads far
							faster; Cablenet had the fastest average download in the latest
							independent test. Current prices are in our{" "}
							<Link
								href="/guides/best-internet-providers-cyprus/"
								className="underline underline-offset-4"
							>
								internet providers guide
							</Link>
							.
						</p>
					</section>

					<div className="pt-4">
						<h2 className={H2}>Home internet speeds by provider</h2>
						<p className="mt-2 max-w-3xl text-base leading-relaxed text-muted">
							Measured download is the average across all plans, so a provider
							with many cheap plans scores lower. Upload is what the network
							type allows. Prices change often: use each provider&apos;s link.
						</p>
					</div>
					{/* Phones: one stacked block per provider; the table wraps badly below 640px. */}
					<ul
						aria-label="Home broadband providers in Cyprus"
						className="space-y-3 sm:hidden"
					>
						{BROADBAND.map((isp) => (
							<li
								key={isp.name}
								className="rounded-card border border-line bg-white px-4 py-2"
							>
								<div className="flex items-center justify-between gap-3">
									{providerLink(isp.name, isp.website)}
									<Badge>{TYPE_LABEL[isp.type]}</Badge>
								</div>
								<dl className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 text-sm">
									<dt className="text-muted">Measured download</dt>
									<dd className="font-bold text-ink">
										{isp.downloadMbps} Mbps
									</dd>
									<dt className="text-muted">Upload</dt>
									<dd className="text-ink">{UPLOAD_LABEL[isp.type]}</dd>
								</dl>
								<a
									href={isp.website}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex min-h-11 items-center text-sm text-primary-hover underline underline-offset-4 hover:decoration-2"
								>
									Check current plans and prices
								</a>
							</li>
						))}
					</ul>
					<DataTable
						caption="Home broadband providers in Cyprus"
						hideCaption
						zebra
						className="hidden sm:block"
						columns={[
							{ header: "Provider" },
							{ header: "Network" },
							{ header: "Measured download" },
							{ header: "Upload" },
							{ header: "Plans and prices" },
						]}
						rows={BROADBAND.map((isp) => [
							providerLink(isp.name, isp.website),
							<Badge key="t">{TYPE_LABEL[isp.type]}</Badge>,
							<span key="d" className="block min-w-40">
								<span className="text-lg font-extrabold tracking-[-0.02em] text-ink">
									{isp.downloadMbps}
								</span>{" "}
								<span className="text-sm text-muted">Mbps</span>
								<span
									aria-hidden="true"
									className="mt-1 block h-1.5 rounded-full bg-sky"
								>
									<span
										className="block h-full rounded-full bg-primary"
										style={{
											width: `${Math.round((isp.downloadMbps / FASTEST) * 100)}%`,
										}}
									/>
								</span>
							</span>,
							<span key="u" className="block">
								<span className="font-bold text-ink">
									{UPLOAD_LABEL[isp.type]}
								</span>
								<span className="block text-sm text-muted">
									{UPLOAD_NOTE[isp.type]}
								</span>
							</span>,
							<a
								key="l"
								href={isp.website}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex min-h-11 items-center text-primary-hover underline underline-offset-4 hover:decoration-2"
							>
								Check plans
							</a>,
						])}
					/>
					<p className="text-sm text-muted">
						Download: Speedchecker, about 40,000 tests, 20 January to 10 April
						2025 (
						<a
							href={SPEED_SOURCE}
							target="_blank"
							rel="noopener noreferrer"
							className="underline underline-offset-4"
						>
							Cyprus fixed broadband report
						</a>
						). For mobile, see the{" "}
						<Link
							href="/guides/best-mobile-providers-cyprus/"
							className="underline underline-offset-4"
						>
							mobile providers guide
						</Link>
						.
					</p>

					<div className="pt-4">
						<h2 className={H2}>Check availability at your address</h2>
					</div>
					<p className="max-w-3xl text-base leading-relaxed text-muted">
						Fibre and cable coverage differs street by street. Confirm
						availability for your exact address on the provider site before
						signing.
					</p>
					<div className="space-y-4">
						{BROADBAND.map((isp) => (
							<div
								key={isp.name}
								className="rounded-card border border-line bg-white p-4"
							>
								<h3 className="mb-1 text-lg font-bold text-ink">{isp.name}</h3>
								<p className="text-sm leading-relaxed text-muted">
									{isp.notes}
								</p>
								<a
									href={isp.checkerUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="mt-1 inline-flex min-h-11 items-center text-sm text-primary-hover underline underline-offset-4 hover:decoration-2"
								>
									Check your address with {isp.name}
								</a>
							</div>
						))}
					</div>
				</>
			)}

			{tab === "mobile" && (
				<>
					<DataTable
						caption="Mobile carriers in Cyprus"
						hideCaption
						zebra
						columns={[
							{ header: "Carrier" },
							{ header: "Current plans and prices" },
						]}
						rows={MOBILE.map((c) => [
							providerLink(c.name, c.website),
							<a
								key="l"
								href={c.website}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex min-h-11 items-center text-primary-hover underline underline-offset-4 hover:decoration-2"
							>
								Check plans
							</a>,
						])}
					/>

					<div className="space-y-4">
						{MOBILE.map((carrier) => (
							<div
								key={carrier.name}
								className="rounded-card border border-line bg-white p-4"
							>
								<h3 className="mb-1 text-lg font-bold text-ink">
									{carrier.name}
								</h3>
								<p className="text-sm leading-relaxed text-muted">
									{carrier.notes}
								</p>
							</div>
						))}
					</div>
				</>
			)}
		</>
	);
}

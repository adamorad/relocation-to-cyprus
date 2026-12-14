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
	englishSupport: boolean;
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
		type: "fibre",
		checkerUrl: "https://www.cyta.com.cy/check-fiber-availability",
		englishSupport: true,
		notes:
			"State-owned incumbent. Sells fibre to the home from 200 Mbps to 2 Gbps, plus TV (Cytavision) and mobile. Has its own fibre availability checker. Cyta is a separate company from Epic.",
		website: "https://www.cyta.com.cy",
	},
	{
		name: "Epic",
		type: "fibre",
		checkerUrl: "https://www.epic.com.cy/en/page/EfoTinQQu/epic-fiber",
		englishSupport: true,
		notes:
			"Formerly MTN Cyprus, renamed Epic in 2019. Separate from Cyta. Sells fibre, mobile and TV, with bundle discounts if you take mobile as well.",
		website: "https://www.epic.com.cy",
	},
	{
		name: "Primetel",
		type: "fibre",
		checkerUrl: "https://order.primetel.com.cy/fixed/en",
		englishSupport: true,
		notes:
			"Sells fibre to the home and gives a discount to its mobile customers. Check availability at your specific address before signing.",
		website: "https://www.primetel.com.cy",
	},
	{
		name: "Cablenet",
		type: "cable",
		checkerUrl: "https://cablenet.com.cy/en/coverage/",
		englishSupport: true,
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
					<div className="rounded-card border border-line bg-sky p-4 md:p-5">
						<h2 className="mb-2 text-xl font-semibold text-ink">
							Short answer
						</h2>
						<p className="text-sm leading-relaxed text-ink">
							Four companies sell home internet in Cyprus: Cyta, Epic and
							Primetel (fibre) and Cablenet (cable). All four have an English
							website. Which network reaches your street matters more than
							price, so check your address on each provider&apos;s own checker
							below before comparing plans. Fibre has the higher upload speed
							(60 to 250 Mbps on 200 Mbps to 1 Gbps plans, against 50 Mbps on
							Cablenet&apos;s 1000M plan). In an independent test by
							Speedchecker (January to April 2025, all plans), average download
							speeds were Cablenet 105.9 Mbps, Epic 98.9, Cyta 76.5 and Primetel
							41.6. Prices read from each provider&apos;s page on 11 December
							2026 are in our{" "}
							<Link
								href="/guides/best-internet-providers-cyprus/"
								className="underline"
							>
								internet providers guide
							</Link>
							; for mobile see the{" "}
							<Link
								href="/guides/best-mobile-providers-cyprus/"
								className="underline"
							>
								mobile providers guide
							</Link>
							. Source:{" "}
							<a
								href="https://observatory.medux.com/?p=4986"
								target="_blank"
								rel="noopener noreferrer"
								className="underline"
							>
								Speedchecker, Cyprus fixed broadband
							</a>
							.
						</p>
					</div>

					<h2 className="text-xl font-semibold text-ink">
						Home internet in Cyprus: fibre and cable providers compared
					</h2>
					<p className="text-sm leading-relaxed text-muted">
						Speeds, prices and contract terms change often and depend on bundles
						and promotions, so this page does not quote them. Use the links
						below to see current plans on each provider site.
					</p>
					{/* Phones: one stacked block per provider; the 4-column table wraps badly below 640px. */}
					<ul
						aria-label="Home broadband providers in Cyprus"
						className="space-y-3 sm:hidden"
					>
						{BROADBAND.map((isp) => (
							<li
								key={isp.name}
								className="rounded-card border border-line bg-white px-4 py-2"
							>
								{providerLink(isp.name, isp.website)}
								<dl className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 text-sm">
									<dt className="text-muted">Type</dt>
									<dd>
										<Badge>{TYPE_LABEL[isp.type]}</Badge>
									</dd>
									<dt className="text-muted">English website</dt>
									<dd className="text-ink">
										{isp.englishSupport ? "Yes" : "No"}
									</dd>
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
							{ header: "Type" },
							{ header: "Current plans and prices" },
							{ header: "English website" },
						]}
						rows={BROADBAND.map((isp) => [
							providerLink(isp.name, isp.website),
							<Badge key="t">{TYPE_LABEL[isp.type]}</Badge>,
							<a
								key="l"
								href={isp.website}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex min-h-11 items-center text-primary-hover underline underline-offset-4 hover:decoration-2"
							>
								Check plans
							</a>,
							isp.englishSupport ? "Yes" : "No",
						])}
					/>

					<h2 className="text-xl font-semibold text-ink">
						Check availability at your address
					</h2>
					<p className="text-sm leading-relaxed text-muted">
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
								<h2 className="mb-1 text-base font-semibold text-ink">
									{isp.name}
								</h2>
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
								<h2 className="mb-1 text-base font-semibold text-ink">
									{carrier.name}
								</h2>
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

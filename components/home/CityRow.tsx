import Link from "next/link";
import { HOME_AREA, HOME_CITIES } from "@/lib/home-content";

const cityImage = (href: string) =>
	`/images/cities/${href.split("/").filter(Boolean).pop()}-800.webp`;

export function CityRow() {
	return (
		<section
			aria-labelledby="area-title"
			className="rc-defer mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14"
		>
			<div className="mb-6 md:mb-8 md:flex md:items-end md:justify-between md:gap-8">
				<h2
					id="area-title"
					className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink"
				>
					{HOME_AREA.heading}
				</h2>
				<p className="mt-2 text-base leading-normal text-muted md:mt-0">
					{HOME_AREA.subtitle}
				</p>
			</div>
			<ul className="grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-5">
				{HOME_CITIES.map((c, i) => (
					<li
						key={c.href}
						className={i === 0 ? "col-span-2 md:col-span-1" : undefined}
					>
						<Link href={c.href} className="rc-city group block text-ink">
							<span className="rc-city-art block overflow-hidden rounded-card bg-sky">
								{/* biome-ignore lint/performance/noImgElement: static export, pre-sized WebP */}
								<img
									src={c.photo ?? cityImage(c.href)}
									alt=""
									width={800}
									height={533}
									loading="lazy"
									decoding="async"
									className="aspect-[3/2] h-auto w-full object-cover"
								/>
							</span>
							<span className="rc-topic-title mt-2.5 block text-[17px] font-bold">
								{c.name}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}

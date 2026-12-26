"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { productGroups, productLinks, PRODUCTS_PATH } from "@/data/routes";

interface ProductsDropdownProps {
	id: string;
	onNavigate: () => void;
}

/** Crops that keep the product in view in the wide frame. */
const crops: Record<string, string> = {
	"/produse/usa-antifoc": "object-[44%_30%]",
	"/produse/perete-antivant": "object-[50%_30%]",
};

/** Products by group, beside a photo of the one that is hovered or focused. */
export default function ProductsDropdown({ id, onNavigate }: ProductsDropdownProps) {
	const pathname = usePathname();
	const [shownPath, setShownPath] = useState(
		() => (productLinks.find(({ path }) => path === pathname) ?? productLinks[0]).path
	);

	return (
		<div
			className="panel-drop absolute inset-x-0 top-[--header] hidden max-h-[calc(100dvh-var(--header))] overflow-y-auto border-t border-navy/10 bg-white shadow-[0_40px_40px_-24px_rgb(20_22_36/0.45)] nav:block"
			id={id}
		>
			<div className="wrap grid grid-cols-12 gap-x-8 pb-12 pt-10">
				<div className="col-span-7 grid grid-cols-2 gap-x-8 gap-y-8">
					{productGroups.map(({ label, links }, index) => (
						<div key={label}>
							<p className="mb-2 font-display text-xl leading-[1.3] text-gold-dark" id={`${id}-group-${index}`}>
								{label}
							</p>
							<ul aria-labelledby={`${id}-group-${index}`}>
								{links.map(({ path, label }) => (
									<li key={path}>
										<Link
											href={path}
											className={`inline-block py-1 text-lg leading-[1.4] underline decoration-1 underline-offset-[6px] transition-colors duration-200 ${
												path === shownPath ? "text-ink decoration-gold" : "text-body decoration-transparent"
											}`}
											aria-current={path === pathname ? "page" : undefined}
											onMouseEnter={() => setShownPath(path)}
											onFocus={() => setShownPath(path)}
											onClick={onNavigate}
										>
											{label}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className="col-span-5 flex flex-col">
					{/* All photos load when the menu opens, so that they are ready when they are needed. */}
					<div className="relative min-h-[300px] flex-1 overflow-hidden bg-mist" aria-hidden="true">
						{productLinks.map(({ path, highlight }) => (
							<Image
								src={highlight}
								alt=""
								sizes="(min-width: 1536px) 582px, 500px"
								className={`object-cover transition-opacity [scale:1.05] duration-300 ${crops[path] ?? ""} ${path === shownPath ? "" : "opacity-0"}`}
								loading="eager"
								fill
								key={path}
							/>
						))}
					</div>

					<div className="mt-4 flex items-baseline justify-between gap-6 font-display leading-[1.3]">
						<span className="text-xl" aria-hidden="true">
							{productLinks.find(({ path }) => path === shownPath)?.label}
						</span>
						<Link
							href={PRODUCTS_PATH}
							className="flex flex-none items-center gap-3 py-1 text-lg text-gold-dark transition-colors hover:text-ink"
							onClick={onNavigate}
						>
							Produse
							<svg aria-hidden="true" width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor">
								<path d="M0 5h21M17 1l4 4-4 4" />
							</svg>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

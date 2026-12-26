"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navRoutes } from "@/data/routes";

interface MobileMenuProps {
	id: string;
	onNavigate: () => void;
}

const itemClassName = "py-[15px] font-display text-xl leading-[1.2]";
const linkClassName = "block py-2.5 text-lg leading-[1.4]";

export default function MobileMenu({ id, onNavigate }: MobileMenuProps) {
	const pathname = usePathname();
	const [isProductsOpen, setIsProductsOpen] = useState(false);
	const productsId = `${id}-products`;

	const linkProps = (path: string) => ({
		href: path,
		"aria-current": pathname === path ? ("page" as const) : undefined,
		onClick: onNavigate,
	});

	return (
		<div
			className="panel-drop absolute inset-x-0 top-[--header] flex max-h-[calc(100dvh-var(--header))] flex-col overflow-y-auto border-t border-navy/10 bg-white px-[--gutter] pb-8 pt-3 shadow-[0_40px_40px_-24px_rgb(20_22_36/0.45)] nav:hidden"
			id={id}
		>
			{navRoutes.map(({ path, label, productGroups }) =>
				productGroups ? (
					<div key={path}>
						<button
							type="button"
							className={`flex w-full items-center justify-between text-left ${itemClassName} ${
								pathname.startsWith(path) ? "text-gold-dark" : ""
							}`}
							aria-expanded={isProductsOpen}
							aria-controls={productsId}
							onClick={() => setIsProductsOpen(!isProductsOpen)}
						>
							{label}
							<svg
								aria-hidden="true"
								className={`mr-1 stroke-gold-dark transition-transform duration-[350ms] ease-glide ${isProductsOpen ? "rotate-180" : ""}`}
								width="15"
								height="9"
								viewBox="0 0 10 6"
								fill="none"
								strokeWidth="1.1"
							>
								<path d="M1 1l4 4 4-4" />
							</svg>
						</button>

						<div
							className={`grid transition-[grid-template-rows] duration-[350ms] ease-glide ${isProductsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
							id={productsId}
							inert={!isProductsOpen}
						>
							<div className="overflow-hidden">
								<div className="mb-3 border-l border-gold pl-5">
									<Link className={`${linkClassName} font-medium`} {...linkProps(path)}>
										Toate produsele
									</Link>

									{productGroups.map((group, index) => (
										<div className="mt-3" key={group.label}>
											<p className="font-display text-base text-gold-dark" id={`${productsId}-${index}`}>
												{group.label}
											</p>
											<ul aria-labelledby={`${productsId}-${index}`}>
												{group.links.map((link) => (
													<li key={link.path}>
														<Link
															className={`${linkClassName} ${pathname === link.path ? "text-gold-dark" : ""}`}
															{...linkProps(link.path)}
														>
															{link.label}
														</Link>
													</li>
												))}
											</ul>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				) : (
					<Link
						className={`${itemClassName} ${pathname === path ? "text-gold-dark" : ""}`}
						key={path}
						{...linkProps(path)}
					>
						{label}
					</Link>
				)
			)}

			<Link href="/contact" className="btn btn-gold mt-4 flex-none" onClick={onNavigate}>
				Solicită ofertă
			</Link>
		</div>
	);
}

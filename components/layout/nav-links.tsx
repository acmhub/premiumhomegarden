"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { navRoutes, PRODUCTS_PATH } from "@/data/routes";
import { useClickAway } from "@/hooks/use-click-away";
import { useTabUnderline } from "@/hooks/use-tab-underline";
import ProductsDropdown from "./products-dropdown";

interface NavLinksProps {
	pathname: string;
	linkColor: string;
}

const isActive = (path: string, pathname: string) =>
	path === PRODUCTS_PATH ? pathname.startsWith(path) : pathname === path;

export default function NavLinks({ pathname, linkColor }: NavLinksProps) {
	const dropdownRef = useRef<HTMLDivElement>(null);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

	const activeIndex = navRoutes.findIndex(({ path }) =>
		isDropdownOpen ? path === PRODUCTS_PATH : isActive(path, pathname)
	);
	const { registerTab, underline, moveUnderline, resetUnderline } = useTabUnderline<HTMLDivElement>(activeIndex);

	useEffect(() => {
		window.addEventListener("scroll", resetUnderline, { passive: true });
		return () => window.removeEventListener("scroll", resetUnderline);
	}, [resetUnderline]);

	useClickAway(dropdownRef, () => setIsDropdownOpen(false));

	return (
		<div className="relative flex flex-col lg:flex-row font-cinzel max-lg:gap-5" id="nav-links">
			{navRoutes.map(({ path, label, productGroups }, index) => {
				const className = `relative nav-link ${linkColor} ${isActive(path, pathname) ? "active" : ""}`;
				const hoverHandlers = {
					// The underline stays on the products tab while its dropdown is open.
					onMouseOver: () => !isDropdownOpen && moveUnderline(index),
					onMouseLeave: resetUnderline,
				};

				return (
					<div key={path} ref={(element) => registerTab(index, element)}>
						{productGroups ? (
							<div ref={dropdownRef}>
								<button
									className={`${className} text-base tracking-normal`}
									type="button"
									aria-expanded={isDropdownOpen}
									onClick={() => setIsDropdownOpen((isOpen) => !isOpen)}
									{...hoverHandlers}
								>
									{label}
								</button>
								<ProductsDropdown groups={productGroups} isOpen={isDropdownOpen} />
							</div>
						) : (
							<Link className={className} href={path} {...hoverHandlers}>
								{label}
							</Link>
						)}

						{index === 0 && (
							<m.span
								className="absolute -bottom-2 block h-px bg-khaki transition-all duration-300"
								animate={underline}
								transition={{ ease: "easeInOut" }}
								id="navlinks-underline"
							/>
						)}
					</div>
				);
			})}
		</div>
	);
}

"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navRoutes, PRODUCTS_PATH } from "@/data/routes";
import { useClickAway } from "@/hooks/use-click-away";
import { useSlidingUnderline } from "@/hooks/use-sliding-underline";
import Logo from "./logo";
import ProductsDropdown from "./products-dropdown";

type Menu = "products" | "mobile";

const PRODUCTS_MENU_ID = "products-menu";
const MOBILE_MENU_ID = "mobile-menu";

const isCurrent = (path: string, pathname: string) =>
	path === PRODUCTS_PATH ? pathname.startsWith(path) : pathname === path;

export default function Navigation() {
	const pathname = usePathname();
	const headerRef = useRef<HTMLElement>(null);
	const productsButtonRef = useRef<HTMLButtonElement>(null);
	const mobileButtonRef = useRef<HTMLButtonElement>(null);
	const { rowRef, underlineRef, moveUnderline, resetUnderline } = useSlidingUnderline(pathname);

	// A menu belongs to the page it was opened on, so navigating closes it.
	const [opened, setOpened] = useState<{ menu: Menu; pathname: string } | null>(null);
	const openMenu = opened?.pathname === pathname ? opened.menu : null;
	const isProductsOpen = openMenu === "products";
	const isMobileOpen = openMenu === "mobile";

	const toggle = (menu: Menu) => setOpened(openMenu === menu ? null : { menu, pathname });
	const close = () => setOpened(null);

	useClickAway(headerRef, close);

	const handleKeyDown = (event: KeyboardEvent) => {
		if (event.key !== "Escape" || !openMenu) return;

		// The focused link is about to disappear, so the focus goes back to the button that opened the menu.
		(isProductsOpen ? productsButtonRef : mobileButtonRef).current?.focus();
		close();
	};

	const underlineHandlers = {
		onMouseEnter: moveUnderline,
		onFocus: moveUnderline,
		onBlur: resetUnderline,
	};

	return (
		<header className="sticky top-0 z-10 -mb-px bg-navy text-white" onKeyDown={handleKeyDown} ref={headerRef}>
			<nav aria-label="Principal" className="wrap flex h-[88px] items-center nav:gap-14">
				<Link
					href="/"
					aria-label="Home & Garden Premium Solutions, acasă"
					className="flex-none"
					onClick={close}
				>
					<Logo size="header" />
				</Link>

				<div className="relative hidden items-center gap-8 nav:flex" onMouseLeave={resetUnderline} ref={rowRef}>
					{navRoutes.map(({ path, label, productGroups }) => {
						const current = isCurrent(path, pathname);
						const className = `nav-item ${current ? "is-current" : ""}`;

						return productGroups ? (
							<button
								type="button"
								className={className}
								data-current={current || undefined}
								aria-expanded={isProductsOpen}
								aria-controls={isProductsOpen ? PRODUCTS_MENU_ID : undefined}
								onClick={() => toggle("products")}
								ref={productsButtonRef}
								key={path}
								{...underlineHandlers}
							>
								{label}
								<svg
									aria-hidden="true"
									className={`stroke-gold transition-transform duration-[350ms] ease-glide ${isProductsOpen ? "rotate-180" : ""}`}
									width="10"
									height="6"
									viewBox="0 0 10 6"
									fill="none"
									strokeWidth="1.3"
								>
									<path d="M1 1l4 4 4-4" />
								</svg>
							</button>
						) : (
							<Link
								href={path}
								className={className}
								data-current={current || undefined}
								aria-current={current ? "page" : undefined}
								onClick={close}
								key={path}
								{...underlineHandlers}
							>
								{label}
							</Link>
						);
					})}
					<span className="nav-underline" aria-hidden="true" ref={underlineRef} />
				</div>

				<Link
					href="/contact"
					className="btn btn-gold ml-auto hidden min-h-[46px] px-[26px] nav:inline-flex"
					onClick={close}
				>
					Solicită ofertă
				</Link>

				<button
					type="button"
					aria-label="Meniu"
					aria-expanded={isMobileOpen}
					aria-controls={isMobileOpen ? MOBILE_MENU_ID : undefined}
					className="ml-auto inline-flex h-12 w-12 items-center justify-end nav:hidden"
					onClick={() => toggle("mobile")}
					ref={mobileButtonRef}
				>
					<svg
						aria-hidden="true"
						className={`burger stroke-gold ${isMobileOpen ? "is-open" : ""}`}
						width="28"
						height="20"
						viewBox="0 0 28 20"
						fill="none"
						strokeWidth="1.5"
					>
						<path d="M0 2h28" />
						<path d="M0 10h28" />
						<path d="M0 18h28" />
					</svg>
				</button>
			</nav>

			{isProductsOpen && <ProductsDropdown id={PRODUCTS_MENU_ID} onNavigate={close} />}

			{isMobileOpen && (
				<div
					className="panel-drop absolute inset-x-0 top-[88px] flex max-h-[calc(100dvh-88px)] flex-col overflow-y-auto bg-navy shadow-[0_40px_40px_-24px_rgb(20_22_36/0.45)] px-5 pb-8 pt-3 nav:hidden"
					id={MOBILE_MENU_ID}
				>
					{navRoutes.map(({ path, label }) => {
						const current = isCurrent(path, pathname);

						return (
							<Link
								href={path}
								className={`py-[15px] font-display text-xl leading-[1.2] ${current ? "text-gold-light" : ""}`}
								aria-current={pathname === path ? "page" : undefined}
								onClick={close}
								key={path}
							>
								{label}
							</Link>
						);
					})}
					<Link href="/contact" className="btn btn-gold mt-4 flex-none" onClick={close}>
						Solicită ofertă
					</Link>
				</div>
			)}
		</header>
	);
}

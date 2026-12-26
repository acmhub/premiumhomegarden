"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavLinks from "./nav-links";
import NavToggle from "./nav-toggle";

interface NavigationProps {
	/** Shown after the links: the offer button, and the contact details on small screens. */
	children: React.ReactNode;
}

const HIDE_AFTER_PX = 1000;

export default function Navigation({ children }: NavigationProps) {
	const pathname = usePathname();

	// Remounting per page closes any open menu and resets the scroll state after a navigation.
	return (
		<NavigationBar pathname={pathname} key={pathname}>
			{children}
		</NavigationBar>
	);
}

function NavigationBar({ pathname, children }: NavigationProps & { pathname: string }) {
	const lastScrollTop = useRef(0);
	const [isVisible, setIsVisible] = useState(true);
	const [isScrolled, setIsScrolled] = useState(false);
	const [isAtTop, setIsAtTop] = useState(true);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const { scrollY } = window;
			const hasScrolled = scrollY > 1;

			setIsScrolled(hasScrolled);
			setIsAtTop(!hasScrolled);

			if (scrollY <= HIDE_AFTER_PX || scrollY < lastScrollTop.current) {
				setIsVisible(true);
			} else if (scrollY > lastScrollTop.current) {
				setIsVisible(false);
			}

			lastScrollTop.current = scrollY;
		};

		// The scroll position is unknown during server rendering, and may be restored before this mounts.
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setIsScrolled(window.scrollY > 1);

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		document.body.classList.toggle("no-scroll", isMenuOpen);
		return () => document.body.classList.remove("no-scroll");
	}, [isMenuOpen]);

	const toggleMenu = () => {
		// The open menu needs the solid bar behind it, even at the top of the page.
		setIsScrolled(!isMenuOpen || window.scrollY >= 100);
		setIsMenuOpen(!isMenuOpen);
	};

	const linkColor = pathname === "/" && isAtTop ? "lg:text-white" : "text-black";

	return (
		<div
			className={`
				fixed top-0 left-0 w-full transition-all duration-200 py-2.5 lg:px-4 z-50
				${isMenuOpen ? "bg-transparent shadow-none" : ""}
				${
					isVisible && !isScrolled
						? "translate-y-12"
						: isScrolled && isVisible
							? "bg-white shadow-md translate-y-0"
							: "-translate-y-full opacity-0"
				}
			`}
			id="navigation"
		>
			<nav className="container flex items-center justify-between">
				<Link
					href="/"
					aria-label="Acasă"
					className={`relative block h-12 w-12 transition-all lg:mr-2.5 ${isScrolled ? "" : "lg:h-16 lg:w-16"}`}
				>
					<Image src="/images/logo.svg" alt="" height={64} width={64} className="object-contain" />
				</Link>

				<div
					className={`
						${
							isMenuOpen
								? "max-lg:absolute max-lg:top-full max-lg:left-0 max-lg:h-[calc(100vh_-_4.28rem)] max-lg:bg-white max-lg:w-full max-lg:p-8 max-lg:pb-40 overflow-y-auto max-lg:border-t max-lg:border-zinc-300"
								: "max-lg:hidden"
						}
						flex flex-col lg:flex-row grow lg:items-center lg:justify-between lg:p-0 lg:pl-6
					`}
					id="navigation-menu"
				>
					<NavLinks pathname={pathname} linkColor={linkColor} />
					{children}
				</div>

				<NavToggle isOpen={isMenuOpen} onToggle={toggleMenu} />
			</nav>
		</div>
	);
}

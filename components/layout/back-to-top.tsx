"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/reduced-motion";

export default function BackToTop() {
	const lastScrollTop = useRef(0);
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const { scrollY, innerHeight } = window;

			if (scrollY <= 1000) {
				setIsVisible(false);
			} else if (scrollY + innerHeight >= document.body.scrollHeight - 500 || scrollY < lastScrollTop.current) {
				setIsVisible(true);
			} else if (scrollY > lastScrollTop.current) {
				setIsVisible(false);
			}

			lastScrollTop.current = scrollY;
		};

		// This component loads late, so the visitor may already have scrolled.
		handleScroll();

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<button
			className={`fixed bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center border border-gold bg-navy text-gold transition-[opacity,transform,background-color] duration-200 hover:bg-navy-hover ${
				isVisible
					? "opacity-100 translate-x-0 pointer-events-auto"
					: "opacity-0 translate-x-5 pointer-events-none"
			}`}
			type="button"
			aria-label="Înapoi sus"
			inert={!isVisible}
			onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
		>
			<svg
				aria-hidden="true"
				width="18"
				height="10"
				viewBox="0 0 18 10"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
			>
				<path d="M1 9l8-8 8 8" />
			</svg>
		</button>
	);
}

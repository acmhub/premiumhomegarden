"use client";

import { useEffect, useRef, useState } from "react";
import { HiOutlineChevronUp } from "react-icons/hi";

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
			className={`fixed bottom-5 right-5 bg-gunmetal text-white h-9 w-9 rounded-full transition-all duration-200 ease-in-out cursor-pointer p-1 z-40 ${
				isVisible
					? "opacity-100 translate-x-0 pointer-events-auto"
					: "opacity-0 translate-x-5 pointer-events-none"
			}`}
			type="button"
			aria-label="Înapoi sus"
			inert={!isVisible}
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
		>
			<HiOutlineChevronUp className="h-full w-full" />
		</button>
	);
}

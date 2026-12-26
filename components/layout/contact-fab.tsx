"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import socials from "@/data/socials";
import { useClickAway } from "@/hooks/use-click-away";

/** Floating button that expands into the contact and social links. */
export default function ContactFab() {
	const containerRef = useRef<HTMLDivElement>(null);
	const [isVisible, setIsVisible] = useState(false);
	const [isExpanded, setIsExpanded] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const hasScrolledEnough = window.scrollY >= 750;

			setIsVisible(hasScrolledEnough);
			if (!hasScrolledEnough) setIsExpanded(false);
		};

		// This component loads late, so the visitor may already have scrolled.
		handleScroll();

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useClickAway(containerRef, () => setIsExpanded(false));

	return (
		<div className="fixed bottom-5 left-5 z-20" ref={containerRef}>
			<button
				className={`relative z-20 flex h-11 w-11 items-center justify-center border text-[#1F2233] transition-[opacity,transform,background-color,border-color] duration-500
					${isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-5 pointer-events-none"}
					${isExpanded ? "border-gold bg-navy !text-gold" : "border-gold bg-gold hover:border-gold-hover hover:bg-gold-hover"}
				`}
				type="button"
				aria-label="Contact"
				aria-expanded={isExpanded}
				inert={!isVisible}
				onClick={() => setIsExpanded((expanded) => !expanded)}
			>
				<svg
					aria-hidden="true"
					className={`transition-transform duration-500 ease-glide ${isExpanded ? "rotate-45" : ""}`}
					width="18"
					height="18"
					viewBox="0 0 18 18"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
				>
					<path d="M9 1V17M1 9H17" />
				</svg>
			</button>

			<div className="absolute left-0 bottom-full mb-2 flex flex-col gap-2">
				<AnimatePresence>
					{isVisible &&
						isExpanded &&
						socials.map(({ href, Icon, label }, index) => (
							<m.a
								initial={{ opacity: 0, y: 50 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 50 }}
								transition={{
									type: "spring",
									stiffness: 100,
									damping: 15,
									delay: index * 0.02,
								}}
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={label}
								className="z-10 flex h-11 w-11 items-center justify-center border border-gold bg-navy text-gold transition-colors hover:bg-navy-hover"
								key={href}
							>
								<Icon className="h-5 w-5" aria-hidden="true" />
							</m.a>
						))}
				</AnimatePresence>
			</div>
		</div>
	);
}

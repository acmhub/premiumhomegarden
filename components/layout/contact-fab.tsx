"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { AiOutlinePlus } from "react-icons/ai";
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
		<div className="fixed bottom-5 left-5 z-40" ref={containerRef}>
			<button
				className={`relative block text-white rounded-full h-9 w-9 transition-all duration-500 cursor-pointer z-20 p-1.5
					${isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-5 pointer-events-none"}
					${isExpanded ? "bg-charcoal rotate-[270deg]" : "bg-khaki"}
				`}
				type="button"
				aria-label="Contact"
				aria-expanded={isExpanded}
				inert={!isVisible}
				onClick={() => setIsExpanded((expanded) => !expanded)}
			>
				<AiOutlinePlus className="h-full w-full" />
			</button>

			<div className="absolute left-0 bottom-full flex flex-col space-y-2.5 mb-2.5">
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
								className="bg-khaki text-white rounded-full z-10 p-2"
								key={href}
							>
								<Icon className="h-5 w-5" />
							</m.a>
						))}
				</AnimatePresence>
			</div>
		</div>
	);
}

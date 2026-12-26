"use client";

import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/reduced-motion";
import ArrowButtons from "./arrow-buttons";

interface GalleryProps {
	/** Heading, shown beside the previous and next buttons. */
	heading: React.ReactNode;
	/** Accessible name of the scrollable row. */
	label: string;
	/** What the buttons move, for screen readers. */
	subject: string;
	children: React.ReactNode;
	/** Sets the width of the columns and the space between them. */
	className: string;
	headClassName?: string;
}

/** Horizontal gallery, moved by touch, the keyboard or its two buttons. It wraps around at both ends. */
export default function Gallery({ heading, label, subject, children, className, headClassName }: GalleryProps) {
	const railRef = useRef<HTMLDivElement>(null);

	const move = (direction: 1 | -1) => {
		const rail = railRef.current;
		if (!rail) return;

		const { scrollLeft, clientWidth, scrollWidth } = rail;
		const end = scrollWidth - clientWidth;
		const isAtEnd = scrollLeft >= end - 4;
		const isAtStart = scrollLeft <= 4;

		let left = scrollLeft + direction * clientWidth * 0.85;
		if (direction === 1 && isAtEnd) left = 0;
		if (direction === -1 && isAtStart) left = end;

		rail.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
	};

	return (
		<>
			<div className={headClassName ?? "section-head !items-center"}>
				{heading}
				<ArrowButtons onPrevious={() => move(-1)} onNext={() => move(1)} subject={subject} />
			</div>

			<div className={`rail ${className}`} role="group" aria-label={label} tabIndex={0} ref={railRef}>
				{children}
			</div>
		</>
	);
}

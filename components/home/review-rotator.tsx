"use client";

import { useEffect, useState } from "react";
import reviews from "@/data/reviews";
import { prefersReducedMotion } from "@/lib/reduced-motion";

const ROTATION_INTERVAL_MS = 6000;

const positions = {
	shown: "review-shown",
	leaving: "review-leaving",
	waiting: "review-waiting",
};

export default function ReviewRotator({ isPaused }: { isPaused: boolean }) {
	const [shownIndex, setShownIndex] = useState(0);

	useEffect(() => {
		if (isPaused) return;

		const interval = setInterval(() => {
			if (!prefersReducedMotion()) setShownIndex((current) => (current + 1) % reviews.length);
		}, ROTATION_INTERVAL_MS);
		return () => clearInterval(interval);
	}, [isPaused]);

	const previousIndex = (shownIndex + reviews.length - 1) % reviews.length;

	// All reviews share one grid cell, so the section keeps the height of the longest one.
	return (
		<div className="grid overflow-hidden lg:col-span-5">
			{reviews.map(({ review, author }, index) => {
				const position = index === shownIndex ? "shown" : index === previousIndex ? "leaving" : "waiting";

				return (
					<figure
						className={`col-start-1 row-start-1 flex flex-col justify-center ${positions[position]}`}
						aria-hidden={position !== "shown"}
						key={author}
					>
						<blockquote className="text-pretty font-quote text-[23px] leading-[1.45]">
							&quot;{review}&quot;
						</blockquote>
						<figcaption className="mt-4 font-display text-lg leading-[1.3] text-gold">- {author}</figcaption>
					</figure>
				);
			})}
		</div>
	);
}

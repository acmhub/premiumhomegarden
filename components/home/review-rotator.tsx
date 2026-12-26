"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import reviews from "@/data/reviews";

const ROTATION_INTERVAL_MS = 5000;

export default function ReviewRotator() {
	const [index, setIndex] = useState(0);
	const { review, author } = reviews[index];

	useEffect(() => {
		const interval = setInterval(() => {
			setIndex((current) => (current + 1) % reviews.length);
		}, ROTATION_INTERVAL_MS);
		return () => clearInterval(interval);
	}, []);

	return (
		<AnimatePresence mode="wait">
			<m.div
				key={review}
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				exit={{ opacity: 0, y: -10 }}
				transition={{ duration: 0.5 }}
				className="h-fit w-full space-y-2.5"
			>
				<p className="tracking-wide italic">&quot;{review}&quot;</p>
				<p className="font-cinzel text-lg">- {author}</p>
			</m.div>
		</AnimatePresence>
	);
}

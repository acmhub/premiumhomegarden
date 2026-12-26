"use client";

import { useEffect, useRef, useState } from "react";
import ArrowButtons from "@/components/ui/arrow-buttons";
import Photo from "@/components/ui/photo";
import { prefersReducedMotion } from "@/lib/reduced-motion";
import type { ProductVariant } from "@/types";
import Descriptions from "./descriptions";

const INTERVAL_MS = 6000;

interface IntroCarouselProps {
	data: ProductVariant[];
	/** Crop of each photo, such as `object-[60%_50%]`. */
	crops: string[];
	/** Puts the photo on the left. */
	mirrored?: boolean;
}

const sides = {
	textLeft: {
		text: "lg:pl-[--edge] lg:pr-[clamp(40px,5vw,72px)]",
		photo: "max-lg:order-first",
		arrows: "lg:left-[--edge]",
	},
	textRight: {
		text: "lg:pl-[clamp(40px,5vw,72px)] lg:pr-[--edge]",
		photo: "order-first",
		arrows: "lg:left-[calc(50%+clamp(40px,5vw,72px))]",
	},
};

/** Moves on by itself, except while it is hovered or focused, or a dialog is open. */
export default function IntroCarousel({ data, crops, mirrored = false }: IntroCarouselProps) {
	const [current, setCurrent] = useState(0);
	const side = mirrored ? sides.textRight : sides.textLeft;
	const isHovered = useRef(false);
	const isFocused = useRef(false);

	const move = (step: number) => setCurrent((index) => (index + step + data.length) % data.length);

	// Restarts after every change, so that a slide chosen by hand also stays for the whole interval.
	useEffect(() => {
		const timer = setInterval(() => {
			const isPaused =
				isHovered.current ||
				isFocused.current ||
				prefersReducedMotion() ||
				document.querySelector('[aria-modal="true"]') !== null;

			if (!isPaused) setCurrent((index) => (index + 1) % data.length);
		}, INTERVAL_MS);

		return () => clearInterval(timer);
	}, [current, data.length]);

	return (
		<section
			className="on-dark bg-navy text-white"
			onMouseEnter={() => (isHovered.current = true)}
			onMouseLeave={() => (isHovered.current = false)}
			onFocus={() => (isFocused.current = true)}
			onBlur={() => (isFocused.current = false)}
		>
			<div className="relative grid">
				{data.map(({ source, title, descriptions }, index) => (
					<div
						className={`transition-[opacity,visibility] duration-700 ease-[ease] [grid-area:1/1] ${index === current ? "" : "invisible opacity-0"}`}
						aria-hidden={index !== current}
						key={title}
					>
						<div className="grid h-full max-lg:grid-rows-[auto_1fr] lg:min-h-[clamp(500px,43vw,680px)] lg:grid-cols-2">
							<div className={`flex flex-col px-[--gutter] pb-[124px] pt-10 lg:justify-center lg:pb-[136px] lg:pt-14 ${side.text}`}>
								<h2 className="title-2 mb-4">{title}</h2>
								<Descriptions paragraphs={descriptions} />
							</div>

							<Photo
								src={source}
								alt={title}
								sizes="(min-width: 1001px) 60vw, 100vw"
								className={`max-lg:aspect-[3/2] ${side.photo}`}
								imageClassName={crops[index]}
								quality={85}
								preload={index === 0}
							/>
						</div>
					</div>
				))}

				<div className={`absolute bottom-10 left-[--gutter] lg:bottom-14 ${side.arrows}`}>
					<ArrowButtons onPrevious={() => move(-1)} onNext={() => move(1)} />
				</div>
			</div>
		</section>
	);
}

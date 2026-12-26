"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import productDrawings from "@/data/product-drawings";
import { productLinks } from "@/data/routes";

/** The list of products, beside the line drawing of the one hovered or focused last. */
export default function Products() {
	const sectionRef = useRef<HTMLElement>(null);
	const [shownPath, setShownPath] = useState(productLinks[0].path);
	const [hasEntered, setHasEntered] = useState(false);
	const { outline, details, opening } = productDrawings[shownPath];

	useEffect(() => {
		if (!sectionRef.current) return;

		const observer = new IntersectionObserver(
			([{ isIntersecting }]) => {
				if (!isIntersecting) return;
				setHasEntered(true);
				observer.disconnect();
			},
			{ threshold: 0.35 }
		);

		observer.observe(sectionRef.current);
		return () => observer.disconnect();
	}, []);

	return (
		<section className="section bg-navy-light text-white max-sm:py-20" ref={sectionRef}>
			<div className="wrap grid items-center gap-x-8 lg:grid-cols-12">
				<div className="hidden max-w-[480px] lg:col-span-5 lg:block" aria-hidden="true">
					{/* The key restarts the drawing animation for each product. */}
					<svg
						className={`h-auto w-full overflow-visible stroke-gold ${hasEntered ? "drawing" : ""}`}
						viewBox="0 0 400 400"
						fill="none"
						key={shownPath}
					>
						<path className="drawing-outline" pathLength={1} d={outline} strokeWidth="1.4" />
						<path className="drawing-details" d={details} strokeWidth=".8" strokeOpacity=".6" />
						{opening && (
							<path className="drawing-opening" d={opening} strokeWidth="1" strokeDasharray="6 5" />
						)}
					</svg>
				</div>

				<div className="lg:col-span-6 lg:col-start-7">
					<h2 className="title-2 mb-10">Produsele noastre</h2>

					<div className="gap-8 sm:columns-2">
						{productLinks.map(({ path, label }) => (
							<Link
								href={path}
								className={`flex min-h-16 break-inside-avoid items-center gap-4 font-display text-lg leading-tight transition-[color,transform] duration-300 ease-glide lg:min-h-[54px] ${
									path === shownPath ? "lg:translate-x-2 lg:text-gold-light" : ""
								}`}
								onMouseEnter={() => setShownPath(path)}
								onFocus={() => setShownPath(path)}
								key={path}
							>
								<svg
									aria-hidden="true"
									className="flex-none stroke-gold lg:hidden"
									width="48"
									height="48"
									viewBox="0 0 400 400"
									fill="none"
								>
									<path d={productDrawings[path].outline} strokeWidth="6.5" />
								</svg>
								{label}
							</Link>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

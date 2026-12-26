"use client";

import { useState } from "react";
import stats from "@/data/stats";
import ReviewRotator from "./review-rotator";

export default function Reviews() {
	const [isPaused, setIsPaused] = useState(false);
	const pause = () => setIsPaused(true);
	const resume = () => setIsPaused(false);

	return (
		<section
			aria-label="Clienți"
			className="bg-navy py-[clamp(48px,4.45vw,64px)] text-white"
			onMouseEnter={pause}
			onMouseLeave={resume}
			onFocus={pause}
			onBlur={resume}
		>
			<div className="wrap grid items-center gap-x-8 gap-y-12 lg:grid-cols-12">
				<ReviewRotator isPaused={isPaused} />

				<div className="grid grid-cols-3 gap-6 lg:col-span-6 lg:col-start-7">
					{stats.map(({ value, label }) => (
						<div className="stat" key={label}>
							<div className="font-display text-[34px] leading-[1.1] text-gold">{value}</div>
							<div className="mt-1.5 text-sm uppercase leading-[1.4] tracking-[0.03em] text-white/[0.82] sm:text-base sm:leading-[1.4] sm:tracking-[0.06em]">
								{label}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

"use client";

import { useState } from "react";
import { m } from "framer-motion";
import LineSeparator from "@/components/ui/line-separator";
import { useTabUnderline } from "@/hooks/use-tab-underline";
import type { CustomisationCategory } from "@/types";

export default function Customisation({ data }: { data: CustomisationCategory[] }) {
	const [activeTab, setActiveTab] = useState(0);
	const { registerTab, underline, moveUnderline, resetUnderline } = useTabUnderline<HTMLButtonElement>(activeTab);

	return (
		<section className="container section-spacing">
			<h2 className="text-center">Personalizare</h2>
			<LineSeparator />

			<div className="relative flex items-center justify-center w-fit mx-auto gap-1 mb-5">
				{data.map(({ label }, index) => (
					<button
						ref={(element) => registerTab(index, element)}
						className="relative text-left text-sm xl:text-base cursor-pointer px-4 py-1.5 z-10"
						type="button"
						aria-pressed={index === activeTab}
						onMouseOver={() => moveUnderline(index)}
						onMouseLeave={resetUnderline}
						onClick={() => setActiveTab(index)}
						key={label}
					>
						{label}
					</button>
				))}

				<m.span
					className="absolute bottom-0 block h-px bg-khaki transition-all pointer-events-none rounded duration-300 z-0"
					animate={underline}
					transition={{ ease: "easeInOut" }}
				/>
			</div>

			<div className="max-lg:grid max-lg:grid-cols-2 lg:flex max-lg:items-center lg:items-start lg:flex-wrap lg:justify-center gap-5">
				{data[activeTab].items.map(({ source, label }) => (
					<div className="block" key={label}>
						{/* eslint-disable-next-line @next/next/no-img-element -- sized by its own dimensions */}
						<img
							src={source}
							alt={label}
							className="max-h-60 w-fit lg:max-w-xs rounded object-contain mx-auto p-0"
						/>
						<p className="text-center lg:text-xl mt-2.5">{label}</p>
					</div>
				))}
			</div>
		</section>
	);
}

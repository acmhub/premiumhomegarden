"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import type { CustomisationCategory } from "@/types";

interface CustomisationProps {
	data: CustomisationCategory[];
	/** On navy with white tiles, instead of on white with grey tiles. */
	dark?: boolean;
}

export default function Customisation({ data, dark = false }: CustomisationProps) {
	const [activeTab, setActiveTab] = useState(0);
	const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
	const baseId = useId();

	const handleKeyDown = (event: KeyboardEvent) => {
		const lastTab = data.length - 1;
		const targets: Record<string, number> = {
			ArrowLeft: activeTab === 0 ? lastTab : activeTab - 1,
			ArrowRight: activeTab === lastTab ? 0 : activeTab + 1,
			Home: 0,
			End: lastTab,
		};
		const target = targets[event.key];
		if (target === undefined) return;

		event.preventDefault();
		setActiveTab(target);
		tabsRef.current[target]?.focus();
	};

	return (
		<section className={`section ${dark ? "on-dark bg-navy-light text-white" : "bg-white"}`}>
			<div className="wrap">
				<h2 className="title-2 mb-8">Personalizare</h2>

				<div className="mb-10 flex flex-wrap" role="tablist" aria-label="Personalizare" onKeyDown={handleKeyDown}>
					{data.map(({ label }, index) => (
						<button
							className="tab"
							type="button"
							role="tab"
							id={`${baseId}-tab-${index}`}
							aria-selected={index === activeTab}
							aria-controls={`${baseId}-panel`}
							tabIndex={index === activeTab ? 0 : -1}
							onClick={() => setActiveTab(index)}
							ref={(element) => {
								tabsRef.current[index] = element;
							}}
							key={label}
						>
							{label}
						</button>
					))}
				</div>

				<div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${activeTab}`}>
					<ul
						className="grid animate-[fade_.3s_ease] grid-cols-2 gap-x-4 gap-y-7 text-[19px] leading-[1.4] lg:grid-cols-4 lg:gap-8"
						key={activeTab}
					>
						{data[activeTab].items.map(({ source, label }) => (
							<li key={label}>
								<span className={`relative mb-3 block aspect-[4/3] ${dark ? "bg-white" : "bg-mist"}`}>
									<Image
										src={source}
										alt={label}
										className="object-contain"
										sizes="(min-width: 1001px) 332px, 50vw"
										fill
									/>
								</span>
								{label}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}

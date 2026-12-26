"use client";

import { useId, useState } from "react";
import faqs from "@/data/faqs";

export default function FAQ() {
	const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
	const baseId = useId();

	return (
		<section className="section bg-white">
			<div className="wrap grid gap-8 lg:grid-cols-12">
				<h2 className="title-2 lg:col-span-4">Întrebări Frecvente</h2>

				<div className="lg:col-span-7 lg:col-start-6">
					{faqs.map(({ question, answer }, index) => {
						const isExpanded = index === expandedIndex;
						const answerId = `${baseId}-${index}`;

						return (
							<div key={question}>
								<h3>
									<button
										className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left font-display text-xl leading-[1.35] transition-colors duration-[250ms] hover:text-gold-dark"
										type="button"
										aria-expanded={isExpanded}
										aria-controls={answerId}
										onClick={() => setExpandedIndex(isExpanded ? null : index)}
									>
										{question}
										<svg
											aria-hidden="true"
											className={`flex-none stroke-gold-dark transition-transform duration-[350ms] ease-glide ${isExpanded ? "rotate-45" : ""}`}
											width="18"
											height="18"
											viewBox="0 0 18 18"
											fill="none"
											strokeWidth="1.5"
										>
											<path d="M9 1V17M1 9H17" />
										</svg>
									</button>
								</h3>

								<div
									className={`grid transition-[grid-template-rows] duration-[400ms] ease-glide ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
									id={answerId}
								>
									<div className="overflow-hidden" aria-hidden={!isExpanded}>
										<p className="copy pb-6 pr-[42px]">{answer}</p>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}

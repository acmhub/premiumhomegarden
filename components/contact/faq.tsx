"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { HiChevronDown } from "react-icons/hi2";
import faqs from "@/data/faqs";

const answerVariants = {
	open: { height: "auto" },
	collapsed: { height: 0 },
};

export default function FAQ() {
	const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

	return (
		<div>
			<h2 className="text-2xl mb-5">Întrebări Frecvente</h2>

			<div className="divide-y divide-khaki">
				{faqs.map(({ question, answer }, index) => {
					const isExpanded = index === expandedIndex;

					return (
						<div className="overflow-hidden mb-4" key={question}>
							<button
								className="flex items-center justify-between w-full text-left cursor-pointer pb-2 pt-6 gap-5"
								type="button"
								aria-expanded={isExpanded}
								onClick={() => setExpandedIndex(isExpanded ? null : index)}
							>
								<span className="font-cinzel text-base">{question}</span>
								<HiChevronDown
									size={20}
									className="shrink-0 transition-all"
									style={{ transform: isExpanded ? "scaleY(-1)" : "" }}
								/>
							</button>
							<AnimatePresence mode="wait">
								{isExpanded && (
									<m.p
										initial="collapsed"
										animate="open"
										exit="collapsed"
										variants={answerVariants}
										transition={{ duration: 0.8, ease: [0.04, 0.62, 0.23, 0.98] }}
									>
										{answer}
									</m.p>
								)}
							</AnimatePresence>
						</div>
					);
				})}
			</div>
		</div>
	);
}

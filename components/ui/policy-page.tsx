import type { PolicyParagraph } from "@/types";
import TitleBand from "./title-band";

interface PolicyPageProps {
	title: string;
	sections: { title: string; paragraphs: PolicyParagraph[] }[];
	/** Shown after the last section. */
	children?: React.ReactNode;
}

/** Lines that begin with an arrow, a dash or a dot are list items: they sit closer, with a hanging indent. */
const isListItem = (paragraph?: PolicyParagraph) =>
	typeof paragraph === "string" && /^[→·•–-]\s/.test(paragraph);

function Paragraphs({ paragraphs, depth = 0 }: { paragraphs: PolicyParagraph[]; depth?: number }) {
	return paragraphs.map((paragraph, index) => {
		const isItem = isListItem(paragraph);
		const spacing = index === 0 ? "" : isItem && isListItem(paragraphs[index - 1]) ? "mt-2.5" : "mt-3.5";

		if (Array.isArray(paragraph)) {
			return (
				<div className={`${spacing} ${depth > 0 ? "pl-7" : ""}`} key={index}>
					<Paragraphs paragraphs={paragraph} depth={depth + 1} />
				</div>
			);
		}

		return (
			<p className={`text-pretty ${spacing} ${isItem ? "pl-5 -indent-5" : ""}`} key={index}>
				{paragraph}
			</p>
		);
	});
}

export default function PolicyPage({ title, sections, children }: PolicyPageProps) {
	return (
		<>
			<TitleBand>{title}</TitleBand>

			<div className="bg-white">
				<div className="wrap flex flex-col gap-[clamp(40px,4.45vw,64px)] py-[clamp(56px,6.7vw,104px)]">
					{sections.map(({ title, paragraphs }, index) => (
						<section className="grid gap-x-8 gap-y-4 lg:grid-cols-12" key={title}>
							<h2 className="title-3 text-balance !text-[22px] lg:col-span-4">
								{index + 1}. {title}
							</h2>
							<div className="lg:col-span-7 lg:col-start-6">
								<Paragraphs paragraphs={paragraphs} />
							</div>
						</section>
					))}

					{children}
				</div>
			</div>
		</>
	);
}

import type { CSSProperties } from "react";
import Image from "next/image";
import TitleBand from "@/components/ui/title-band";
import portfolio from "@/data/portfolio";
import { getImageRatio } from "@/lib/image-size";
import { createMasonry } from "@/lib/masonry";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Portofoliu",
	description:
		"Fiecare proiect este unic, iar noi oferim soluții personalizate pentru a satisface nevoile specifice ale clienților noștri. Produsele noastre reflectă standarde înalte de calitate și durabilitate, garantând satisfacția clienților.",
	canonical: "/portofoliu",
});

export default async function PortfolioPage() {
	const ratios = await Promise.all(portfolio.map(({ source }) => getImageRatio(source)));
	const small = createMasonry(ratios, { columns: 2, gap: 0.023 });
	const medium = createMasonry(ratios, { columns: 3, gap: 0.015 });
	const large = createMasonry(ratios, { columns: 4, gap: 0.0115 });

	return (
		<>
			<TitleBand tall>Portofoliu</TitleBand>

			{/* The top of the photos overlaps the title band. */}
			<section className="relative -mt-[clamp(112px,12vw,176px)] px-5 pb-[clamp(80px,7.8vw,128px)] sm:px-[clamp(8px,1.7vw,24px)]">
				<div
					className="relative mx-auto aspect-[--small] max-w-[1672px] sm:aspect-[--medium] lg:aspect-[--large]"
					style={
						{
							"--small": small.aspectRatio,
							"--medium": medium.aspectRatio,
							"--large": large.aspectRatio,
						} as CSSProperties
					}
				>
					{portfolio.map(({ source, alt }, index) => (
						<figure
							className="photo absolute inset-[--small] sm:inset-[--medium] lg:inset-[--large]"
							style={
								{
									"--small": small.tiles[index].inset,
									"--medium": medium.tiles[index].inset,
									"--large": large.tiles[index].inset,
								} as CSSProperties
							}
							key={source}
						>
							<Image
								src={source}
								alt={alt || `Proiect realizat, fotografia ${index + 1}`}
								sizes={`(min-width: 1001px) ${large.tiles[index].viewportWidth}, (min-width: 641px) ${medium.tiles[index].viewportWidth}, ${small.tiles[index].viewportWidth}`}
								loading={index < 6 ? "eager" : "lazy"}
								fetchPriority={index === 0 ? "high" : undefined}
								fill
							/>
						</figure>
					))}
				</div>
			</section>
		</>
	);
}

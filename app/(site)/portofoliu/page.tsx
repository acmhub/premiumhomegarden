import Image from "next/image";
import TitleBand from "@/components/ui/title-band";
import portfolio from "@/data/portfolio";
import { getImageRatio } from "@/lib/image-size";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Portofoliu",
	description:
		"Fiecare proiect este unic, iar noi oferim soluții personalizate pentru a satisface nevoile specifice ale clienților noștri. Produsele noastre reflectă standarde înalte de calitate și durabilitate, garantând satisfacția clienților.",
	canonical: "/portofoliu",
});

export default async function PortfolioPage() {
	const photos = await Promise.all(
		portfolio.map(async ({ source, alt }, index) => ({
			source,
			alt: alt || `Proiect realizat, fotografia ${index + 1}`,
			ratio: await getImageRatio(source),
		}))
	);

	return (
		<>
			<TitleBand tall>Portofoliu</TitleBand>

			{/* Rows of equal height that show every photo whole; the first row overlaps the title band. */}
			<section className="relative -mt-[clamp(112px,12vw,176px)] pb-[clamp(80px,7.8vw,128px)]">
				<div className="mx-auto flex max-w-[1720px] flex-wrap gap-[clamp(8px,1.1vw,16px)] px-5 [--row:128px] sm:px-[clamp(8px,1.7vw,24px)] sm:[--row:clamp(240px,18vw,290px)]">
					{photos.map(({ source, alt, ratio }, index) => (
						<figure
							className="photo"
							style={{ flex: `${ratio} 1 calc(${ratio} * var(--row))`, aspectRatio: ratio }}
							key={source}
						>
							<Image
								src={source}
								alt={alt}
								sizes={`(min-width: 641px) ${Math.round(ratio * 340)}px, ${Math.round(ratio * 180)}px`}
								loading={index < 6 ? "eager" : "lazy"}
								fetchPriority={index === 0 ? "high" : undefined}
								fill
							/>
						</figure>
					))}
					{/* Takes up the rest of the last row, so that its photos are not stretched. */}
					<span aria-hidden="true" className="flex-[6_0_0px]" />
				</div>
			</section>
		</>
	);
}

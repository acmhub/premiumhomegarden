import Image from "next/image";
import Gallery from "@/components/ui/gallery";
import type { ProductModel } from "@/types";

interface ModelGalleryProps {
	/** With `ratio`, each picture keeps its own proportions instead of sharing the frame. */
	data: (ProductModel & { ratio?: number })[];
	/** Precedes the model name in the alternative texts. */
	productName: string;
	title: string;
	subtitle?: string;
	/** Rows, column widths and gaps of the gallery, and the type of the names. */
	className: string;
	/** Proportions of the pictures and the space under them. */
	frameClassName: string;
	fit?: "contain" | "cover";
}

/** Long list of models in a horizontal gallery, filled column by column. */
export default function ModelGallery({
	data,
	productName,
	title,
	subtitle,
	className,
	frameClassName,
	fit = "contain",
}: ModelGalleryProps) {
	return (
		<Gallery
			heading={
				<h2 className="title-2">
					{title}
					{subtitle && (
						<>
							<br />
							<span className="text-[.68em]">{subtitle}</span>
						</>
					)}
				</h2>
			}
			label={subtitle ? `${title} ${subtitle}` : title}
			subject={(subtitle ?? title).toLowerCase()}
			headClassName="section-head !mb-[clamp(32px,3.4vw,48px)] !items-center"
			className={className}
		>
			{data.map(({ source, name, ratio }) => (
				<figure key={source}>
					<span className={`relative block ${frameClassName}`} style={{ aspectRatio: ratio }}>
						<Image
							src={source}
							alt={`${productName} ${name}`}
							className={fit === "cover" ? "object-cover" : "object-contain"}
							fill
							unoptimized
						/>
					</span>
					<figcaption>{name}</figcaption>
				</figure>
			))}
		</Gallery>
	);
}

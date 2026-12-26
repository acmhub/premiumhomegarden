import Image from "next/image";
import Link from "next/link";
import TitleBand from "@/components/ui/title-band";
import { productLinks } from "@/data/routes";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Produse",
	description:
		"Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente. Datorită produselor premium pe care le utilizăm asigurăm parteneriate de lungă durată adaptându-ne ultimelor tendințe și investind în dezvoltarea serviciilor noastre.",
	canonical: "/produse",
});

/** Closer crops than the full photo, so that each product fills its tall frame. */
const crops: Record<string, string> = {
	"/produse/tamplarie-lemn": "origin-[50%_9%] [scale:1.27]",
	"/produse/usa-antifoc": "object-[44%_50%] origin-[50%_26%] [scale:1.22]",
	"/produse/usa-garaj": "origin-[50%_61%] [scale:1.42]",
	"/produse/perete-antivant": "object-[41%_50%] origin-[50%_15%] [scale:1.17]",
	"/produse/panel-ornamental": "origin-[50%_9%] [scale:1.27]",
	"/produse/rulou-exterior": "origin-[50%_9%] [scale:1.27]",
	"/produse/plasa-insecte": "origin-[50%_9%] [scale:1.27]",
	"/produse/sticla": "object-[53%_50%] origin-[50%_20%] [scale:1.27]",
};
const defaultCrop = "origin-[50%_15%] [scale:1.17]";

export default function ProductsPage() {
	return (
		<>
			<TitleBand tall>Produse</TitleBand>

			{/* The first row overlaps the title band, and every other column sits lower. */}
			<section className="relative -mt-[clamp(112px,12vw,176px)] pb-[clamp(80px,7.8vw,128px)]">
				<div className="wrap grid grid-cols-2 gap-x-4 gap-y-8 pb-10 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14">
					{productLinks.map(({ path, label, highlight }, index) => (
						<Link
							href={path}
							className="photo-link transition-colors duration-[250ms] even:translate-y-8 hover:text-gold-dark lg:even:translate-y-10"
							key={path}
						>
							<span className="photo aspect-[5/7]">
								<Image
									src={highlight}
									alt=""
									className={crops[path] ?? defaultCrop}
									sizes="(min-width: 1001px) 60vw, 100vw"
									preload={index < 2}
									loading={index >= 2 && index < 4 ? "eager" : undefined}
									fill
								/>
							</span>
							<span className="mt-4 block text-balance font-display text-[17px] leading-[1.3] sm:text-[21px]">
								{label}
							</span>
						</Link>
					))}
				</div>
			</section>
		</>
	);
}

import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import windwallTypes from "@/data/products/wind-wall";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Perete Antivânt",
	description:
		"Peretele de folie antivânt pentru închideri terasă - soluția inteligentă pentru optimizarea spațiului exterior! Indiferent de vreme, acest perete de folie antivânt vă permite să vă extindeți sezonul de utilizare a terasei și să vă protejați de factorii externi. Realizat din materiale durabile și rezistente, acest perete de folie antivânt oferă o barieră eficientă împotriva vântului și intemperiilor, asigurându-vă un mediu confortabil și protejat.",
	canonical: "/produse/perete-antivant",
});

export default function PereteAntivantPage() {
	return (
		<ProductPage title="Perete Antivânt" endsGrey>
			{/* Each text card overlaps its photo, on alternating sides. */}
			<section className="section bg-mist">
				<div className="wrap flex flex-col gap-[clamp(64px,6.7vw,104px)]">
					{windwallTypes.map(({ source, title, descriptions }, index) => {
						const isCardRight = index % 2 === 0;

						return (
							<article className="lg:grid lg:grid-cols-12 lg:items-end" key={title}>
								<Photo
									src={source}
									alt={title}
									sizes="(min-width: 1536px) 960px, (min-width: 1001px) 67vw, 100vw"
									className={`aspect-[757/500] ${isCardRight ? "lg:[grid-area:1/1/2/9]" : "lg:[grid-area:1/5/2/13]"}`}
									imageClassName="[scale:1.04]"
									preload={index === 0}
									settle={index > 0}
								/>
								<div
									className={`relative -mt-10 bg-white px-6 py-7 lg:mb-12 lg:mt-0 lg:p-[clamp(32px,3.6vw,52px)] ${
										isCardRight
											? "max-lg:ml-6 lg:[grid-area:1/8/2/13]"
											: "max-lg:mr-6 lg:[grid-area:1/1/2/6]"
									}`}
								>
									<h2 className="title-2 mb-4">{title}</h2>
									<Descriptions paragraphs={descriptions} />
								</div>
							</article>
						);
					})}
				</div>
			</section>
		</ProductPage>
	);
}

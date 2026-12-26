import Customisation from "@/components/products/customisation";
import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import { garageDoors, customisationData } from "@/data/products/garage-door";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Ușă Garaj",
	description:
		"Comoditatea și siguranța în utilizare, eleganța designului, încorporarea celor mai noi tehnologii în conformitate cu normele europene referitoare la siguranța în exploatare precum și disponibilitatea unei game de echipări opționale fac ca ușile noastre de garaj să fie soluția ideală pentru dumneavoastră.",
	canonical: "/produse/usa-garaj",
});

/** Closer crops, in the order of the models. */
const crops = ["", "[scale:1.14]", "[scale:1.05]", "[scale:1.1]"];

export default function UsaGarajPage() {
	return (
		<ProductPage title="Ușă de Garaj">
			<section className="section bg-mist">
				<div className="wrap flex flex-col gap-8 lg:gap-0">
					{garageDoors.map(({ source, title, descriptions }, index) => (
						<article className="grid lg:min-h-[440px] lg:grid-cols-2" key={title}>
							<Photo
								src={source}
								alt={title}
								sizes="(min-width: 1288px) 620px, (min-width: 1001px) 50vw, 100vw"
								className={`max-lg:aspect-[3/2] ${index % 2 === 1 ? "lg:order-2" : ""}`}
								imageClassName={crops[index]}
								preload={index === 0}
								settle={index > 0}
							/>
							<div className="flex flex-col justify-center bg-white p-[clamp(32px,4.45vw,64px)]">
								<h2 className="title-2 mb-5">{title}</h2>
								<Descriptions paragraphs={descriptions} />
							</div>
						</article>
					))}
				</div>
			</section>

			<Customisation data={customisationData} />
		</ProductPage>
	);
}

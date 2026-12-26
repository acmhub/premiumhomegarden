import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import copertinaModels from "@/data/products/copertina-models";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Copertină",
	description:
		"Copertina este concepută să fie folosită pe tot parcursul anului. Astfel, nu mai depinzi de anotimpuri sau de condițiile meteo atunci când vrei să te relaxezi.",
	canonical: "/produse/copertina",
});

export default function CopertinaPage() {
	return (
		<ProductPage title="Copertină">
			{/* Two staggered columns; the last model has a row of its own, with the text beside the photo. */}
			<section className="bg-white pb-[clamp(80px,7.8vw,128px)] pt-[clamp(56px,5.6vw,96px)]">
				<div className="wrap grid items-start gap-16 lg:grid-cols-2 lg:gap-y-[88px]">
					{copertinaModels.map(({ source, title, descriptions }, index) => {
						const isLast = index === copertinaModels.length - 1;
						const offset = index % 2 === 1 ? "lg:mt-[120px]" : index > 0 ? "lg:-mt-8" : "";

						return (
							<article
								className={isLast ? "gap-x-16 lg:col-span-2 lg:grid lg:grid-cols-2" : offset}
								key={title}
							>
								<Photo
									src={source}
									alt={title}
									sizes="(min-width: 1288px) 588px, (min-width: 1001px) 50vw, 100vw"
									className="aspect-[703/480]"
									imageClassName="[scale:1.03]"
									preload={index === 0}
									settle={index > 0}
								/>
								<div>
									<h2 className="title-2 mb-3.5 mt-7 !text-[clamp(24px,2.1vw,30px)]">{title}</h2>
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

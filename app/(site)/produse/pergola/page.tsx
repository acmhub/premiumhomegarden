import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import pergolaModels from "@/data/products/pergola-models";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Pergolă",
	description:
		"O completare uimitoare pentru casa sau curtea dumneavoastră, pergola vă va transforma cu siguranță spațiul de locuit în aer liber. ",
	canonical: "/produse/pergola",
});

/** The first section continues the navy of the title band. */
const backgrounds = ["on-dark bg-navy !pt-0 text-white", "bg-white", "bg-mist"];

export default function PergolaPage() {
	return (
		<ProductPage title="Pergolă" endsGrey>
			{pergolaModels.map(({ source, title, descriptions }, index) => {
				const isImageLeft = index % 2 === 0;

				return (
					<section className={`section ${backgrounds[index]}`} key={title}>
						<div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12">
							<div className={`lg:row-start-1 lg:col-span-6 ${isImageLeft ? "" : "lg:col-start-7"}`}>
								<Photo
									src={source}
									alt={title}
									sizes="(min-width: 1536px) 701px, (min-width: 1001px) 50vw, 100vw"
									className="aspect-[703/568] lg:sticky lg:top-[120px]"
									imageClassName="[scale:1.05]"
									preload={index === 0}
									settle={index > 0}
								/>
							</div>

							<div
								className={`self-center lg:row-start-1 lg:col-span-5 ${isImageLeft ? "lg:col-start-8" : "lg:col-start-1"}`}
							>
								<h2 className="title-2 mb-6">{title}</h2>
								<Descriptions paragraphs={descriptions} />
							</div>
						</div>
					</section>
				);
			})}
		</ProductPage>
	);
}

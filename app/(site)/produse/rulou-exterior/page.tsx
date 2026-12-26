import Image from "next/image";
import Customisation from "@/components/products/customisation";
import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import { rollerTypes, customisationData } from "@/data/products/exterior-roller";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Rulou Exterior Aluminiu",
	description:
		"Ruloul este o soluție eficientă și durabilă pentru orice tip de locuință. Un design excepțional și o gamă largă de opțiuni fac aceste obloane perfecte atât pentru protecție, cât și pentru intimitate.",
	canonical: "/produse/rulou-exterior",
});

export default function RulouExteriorPage() {
	return (
		<ProductPage title="Rulou Exterior Aluminiu">
			{rollerTypes.map(({ source, profile, title, descriptions }, index) => {
				// Text, photo and cross-section, mirrored on the second row.
				const isMirrored = index % 2 === 1;

				return (
					<section className={`section ${isMirrored ? "bg-mist" : "bg-white"}`} key={title}>
						<div className="wrap grid items-center gap-8 lg:grid-cols-12">
							<div className={`lg:col-span-4 ${isMirrored ? "order-3" : ""}`}>
								<h2 className="title-2 mb-5">{title}</h2>
								<Descriptions paragraphs={descriptions} />
							</div>

							<Photo
								src={source}
								alt={title}
								sizes="(min-width: 1536px) 581px, (min-width: 1001px) 40vw, 100vw"
								className={`aspect-[4/3] lg:col-span-5 ${isMirrored ? "order-2" : ""}`}
								imageClassName="[scale:1.05]"
								preload={index === 0}
								settle={index > 0}
							/>

							{profile && (
								<div className={`relative h-[clamp(360px,32vw,460px)] lg:col-span-3 ${isMirrored ? "order-1" : ""}`}>
									<Image
										src={profile}
										alt={title}
										className="object-contain mix-blend-multiply"
										sizes="(min-width: 1001px) 348px, 100vw"
										fill
									/>
								</div>
							)}
						</div>
					</section>
				);
			})}

			<Customisation data={customisationData} dark />
		</ProductPage>
	);
}

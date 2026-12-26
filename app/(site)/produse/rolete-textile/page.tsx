import ModelGallery from "@/components/products/model-gallery";
import ProductPage from "@/components/products/product-page";
import { rolete, zebra, jaluzele } from "@/data/products/textile-roller";
import { getImageRatio } from "@/lib/image-size";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Rolete Textile",
	description:
		"Roletele textile adaugă stil și personalitate interiorului clădirilor, reprezentând o soluție simplă și economică pentru decorarea acestuia, în anumite situații putând înlocui jaluzelele verticale.",
	canonical: "/produse/rolete-textile",
});

const fabricClassName =
	"auto-cols-[44%] gap-x-4 gap-y-5 text-[17px] leading-[1.35] sm:auto-cols-[calc((100%-48px)/3)] sm:gap-6 lg:auto-cols-[calc((100%-120px)/6)]";

export default async function RoleteTextilePage() {
	const blinds = await Promise.all(
		jaluzele.map(async (blind) => ({ ...blind, ratio: await getImageRatio(blind.source) }))
	);

	return (
		<ProductPage title="Rolete Textile">
			<section className="section bg-white">
				<div className="wrap">
					<ModelGallery
						data={rolete}
						productName="Rolete Textile"
						title="Modele Rolete Textile"
						className={`${fabricClassName} grid-rows-[repeat(4,auto)]`}
						frameClassName="mb-2 aspect-[180/112]"
						fit="cover"
					/>
				</div>
			</section>

			<section className="section bg-mist">
				<div className="wrap">
					<ModelGallery
						data={zebra}
						productName="Rolete Textile Zebra"
						title="Modele Rolete Textile"
						subtitle="Zebra Day&Night"
						className={`${fabricClassName} grid-rows-[repeat(3,auto)]`}
						frameClassName="mb-2 aspect-[180/112]"
						fit="cover"
					/>
				</div>
			</section>

			<section className="section bg-white">
				<div className="wrap">
					<ModelGallery
						data={blinds}
						productName="Jaluzele Verticale"
						title="Modele Jaluzele Verticale"
						className="auto-cols-[74%] items-end gap-5 font-display text-[19px] !leading-[1.3] sm:auto-cols-[calc((100%-32px)/2)] sm:gap-8 lg:auto-cols-[calc((100%-96px)/4)]"
						frameClassName="mb-3.5"
					/>
				</div>
			</section>
		</ProductPage>
	);
}

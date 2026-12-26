import { ScrollableModels } from "@/components/products/models";
import ProductPage from "@/components/products/product-page";
import ProductSection from "@/components/products/product-section";
import { rolete, zebra, jaluzele } from "@/data/products/textile-roller";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Rolete Textile",
	description:
		"Roletele textile adaugă stil și personalitate interiorului clădirilor, reprezentând o soluție simplă și economică pentru decorarea acestuia, în anumite situatii putând înlocui jaluzelele verticale.",
	canonical: "/produse/rolete-textile",
});

export default function RoleteTextilePage() {
	return (
		<ProductPage title="Rolete Textile">
			<ProductSection title="Modele Rolete Textile">
				<ScrollableModels data={rolete} productName="Rolete Textile" />
			</ProductSection>

			<ProductSection
				title={
					<>
						Modele Rolete Textile
						<br />
						<span className="text-base">Zebra Day&Night</span>
					</>
				}
			>
				<ScrollableModels data={zebra} productName="Rolete Textile Zebra" />
			</ProductSection>

			<ProductSection title="Modele Jaluzele Verticale">
				<ScrollableModels data={jaluzele} productName="Jaluzele Verticale" />
			</ProductSection>
		</ProductPage>
	);
}

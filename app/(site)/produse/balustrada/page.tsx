import Models from "@/components/products/models";
import ProductPage from "@/components/products/product-page";
import ProductSection from "@/components/products/product-section";
import Variants from "@/components/products/variants";
import { railingTypes, railingModels } from "@/data/products/railing";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Balustradă",
	description:
		"Nu există nici o îndoială că o balustradă oferă eleganță oricărei locuințe sau proprietăți comerciale. Oferim diferite forme de balustrade și accesorii.",
	canonical: "/produse/balustrada",
});

export default function BalustradaPage() {
	return (
		<ProductPage title="Balustradă">
			<Variants data={railingTypes} />

			<ProductSection title="Tipuri de Prindere">
				<Models
					data={railingModels}
					productName="Balustrada"
					grid="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
				/>
			</ProductSection>
		</ProductPage>
	);
}

import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
import copertinaModels from "@/data/products/copertina-models";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Copertină",
	description:
		"Copertina este concepută să fie folosite pe tot parcursul anului. Astfel, nu mai depinzi de anotimpuri sau de condițiile meteo atunci când vrei să te relaxezi.",
	canonical: "/produse/copertina",
});

export default function CopertinaPage() {
	return (
		<ProductPage title="Copertină">
			<Variants data={copertinaModels} />
		</ProductPage>
	);
}

import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
import pergolaModels from "@/data/products/pergola-models";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Pergola",
	description:
		"O completare uimitoare pentru casa sau curtea dumneavoastră, pergola vă va transforma cu siguranță spațiul de locuit în aer liber. ",
	canonical: "/produse/pergola",
});

export default function PergolaPage() {
	return (
		<ProductPage title="Pergola">
			<Variants data={pergolaModels} />
		</ProductPage>
	);
}

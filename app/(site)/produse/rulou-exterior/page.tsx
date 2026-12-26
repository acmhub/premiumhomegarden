import Customisation from "@/components/products/customisation";
import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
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
			<Variants data={rollerTypes} />
			<Customisation data={customisationData} />
		</ProductPage>
	);
}

import Customisation from "@/components/products/customisation";
import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
import { garageDoors, customisationData } from "@/data/products/garage-door";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Ușă Garaj",
	description:
		"Comoditatea și siguranța în utilizare, eleganța designului, incorporarea celor mai noi tehnologii îconformitate cu normele europene referitoare la siguranță în exploatare precum și disponibilitatea unei game de echipări opționale fac ca ușile noastre de garaj să fie soluția ideală pentru dumneavoastră.",
	canonical: "/produse/usa-garaj",
});

export default function UsaGarajPage() {
	return (
		<ProductPage title="Ușă de Garaj">
			<Variants data={garageDoors} />
			<Customisation data={customisationData} />
		</ProductPage>
	);
}

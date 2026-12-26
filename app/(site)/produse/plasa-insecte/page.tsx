import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
import insectsNet from "@/data/products/insects-net";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Plase contra Insectelor",
	description:
		"Plasele tip Plisse sunt cele mai elegante și fac parte din gama de produse Premium. Folosim un sistem inovator pe piața din România.",
	canonical: "/produse/plasa-insecte",
});

export default function PlasaInsectePage() {
	return (
		<ProductPage title="Plase contra Insectelor">
			<Variants data={insectsNet} />
		</ProductPage>
	);
}

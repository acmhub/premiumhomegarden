import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
import windwallTypes from "@/data/products/wind-wall";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Perete Antivânt",
	description:
		"Peretele de folie antivant pentru închideri terasă - soluția inteligentă pentru optimizarea spațiului exterior! Indiferent de vreme, acest perete de folie antivant vă permite să vă extindeți sezonul de utilizare a terasei și să vă protejați de factorii externi. Realizat din materiale durabile și rezistente, acest perete de folie antivant oferă o barieră eficientă împotriva vântului și intemperiilor, asigurându-vă un mediu confortabil și protejat.",
	canonical: "/produse/perete-antivant",
});

export default function PereteAntivantPage() {
	return (
		<ProductPage title="Perete Antivânt">
			<Variants data={windwallTypes} />
		</ProductPage>
	);
}

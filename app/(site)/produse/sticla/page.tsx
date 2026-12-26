import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
import glass from "@/data/products/glass";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Sticlă",
	description:
		"Descoperiți plăcerea de a vă decora casa cu sticlă decorativă unică, care adaugă un strop de originalitate și farmec în fiecare colț. Protejați-vă și asigurați-vă pacea cu sticlă securizată de înaltă performanță. Îmbinați funcționalitatea cu estetica și creați un mediu distinctiv și personalizat cu lucrările noastre variate din sticlă.",
	canonical: "/produse/sticla",
});

export default function SticlaPage() {
	return (
		<ProductPage title="Sticlă">
			<Variants data={glass} />
		</ProductPage>
	);
}

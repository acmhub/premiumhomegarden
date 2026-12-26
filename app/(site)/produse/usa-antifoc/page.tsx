import Models from "@/components/products/models";
import ProductPage from "@/components/products/product-page";
import ProductSection from "@/components/products/product-section";
import fireDoor from "@/data/products/fire-door";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Ușă Antifoc",
	description:
		"Ușile rezistente la foc sunt foarte importante pentru protecția ta, acestea formează o barieră în calea răspândirii focului și pot salva o mulțime de vieți. Au proprietăți care le fac să se transforme în adevărate bariere în calea focului. ",
	canonical: "/produse/usa-antifoc",
});

export default function UsaAntifocPage() {
	return (
		<ProductPage title="Ușă Antifoc">
			<ProductSection title="Modele Ușă Antifoc">
				<Models data={fireDoor} productName="Ușă Antifoc" grid="grid-cols-2 md:grid-cols-3" />
			</ProductSection>
		</ProductPage>
	);
}

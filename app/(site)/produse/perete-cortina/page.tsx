import ProductPage from "@/components/products/product-page";
import Variants from "@/components/products/variants";
import curtainWallTypes from "@/data/products/curtain-wall";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Perete Cortină",
	description:
		"Pereții cortină structurali sunt realizați cu un sistem special din aluminiu ce oferă, la exterior, aspectul de sticlă continuă.",
	canonical: "/produse/perete-cortina",
});

export default function PereteCortinaPage() {
	return (
		<ProductPage title="Perete Cortină">
			<Variants data={curtainWallTypes} />
		</ProductPage>
	);
}

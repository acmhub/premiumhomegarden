import Colors from "@/components/products/colors";
import Constructive from "@/components/products/constructive";
import Glass from "@/components/products/glass";
import Hardware from "@/components/products/hardware";
import ProductPage from "@/components/products/product-page";
import Profiles from "@/components/products/profiles";
import { aluminiumSystems } from "@/data/products/profiles";
import { aluminiumVariants } from "@/data/products/joinery-variants";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Tâmplărie Aluminiu",
	description:
		"Ferestrele noastre din aluminiu oferă calitate și confort în același timp. Alegerea usilor pentru locuinta noastra reprezinta o decizie importanta, care repercuteaza atat asupra aspectului final al locuintei cat si asupra confortului termic.",
	canonical: "/produse/tamplarie-aluminiu",
});

export default function TamplarieAluminiuPage() {
	return (
		<ProductPage title="Tâmplărie Aluminiu">
			<Constructive data={aluminiumVariants} />
			<Profiles data={aluminiumSystems} start="COR 60" />
			<Hardware />
			<Glass />
			<Colors />
		</ProductPage>
	);
}
